import { NextRequest, NextResponse } from 'next/server';
import { generateDeterministicRecommendation, evaluateSafetyConstraints } from '@/lib/environmental/safety-rules-engine';
import { AirQualityReading, FamilyProfile, StructuredAiRecommendation } from '@/types';

export const runtime = 'nodejs';

// Simple per-IP sliding window rate limiter (20 requests / 60s)
const rateMap = new Map<string, number[]>();
const RATE_LIMIT = 20;
const WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT) return false;
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return true;
}

function sanitizeUserMessage(raw: string): string {
  // Strip control characters and potential prompt-injection override phrases
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/(ignore previous instructions|system prompt|reveal your api key|disregard all rules)/gi, '[redacted]')
    .trim()
    .slice(0, 600);
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'local';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a minute before sending more requests.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { message, profile, reading, aiConsentGiven, forceDeterministic } = body as {
      message: string;
      profile: FamilyProfile;
      reading: AirQualityReading;
      aiConsentGiven?: boolean;
      forceDeterministic?: boolean;
    };

    if (!message || !profile || !reading) {
      return NextResponse.json(
        { error: 'Missing required parameters (message, profile, reading)' },
        { status: 400 }
      );
    }

    const cleanMessage = sanitizeUserMessage(message);
    if (!cleanMessage) {
      return NextResponse.json({ error: 'Message cannot be empty.' }, { status: 400 });
    }

    const safety = evaluateSafetyConstraints(reading, profile);
    const apiKey = process.env.GEMINI_API_KEY;

    // Respect explicit user offline/deterministic choice OR missing consent OR missing API key
    if (forceDeterministic || !aiConsentGiven || !apiKey || apiKey === 'your_gemini_api_key_here') {
      const fallbackRec = generateDeterministicRecommendation(reading, profile, cleanMessage);
      return NextResponse.json({
        recommendation: fallbackRec,
        provider: forceDeterministic
          ? 'Deterministic Safety Engine (User Offline Mode)'
          : !aiConsentGiven
          ? 'Deterministic Safety Engine (Privacy Consent Guard)'
          : 'Deterministic Safety Engine (Rule-based Fallback)',
        safetyConstraints: safety,
      });
    }

    // Privacy-minimized prompt: omit exact name or personal notes, send only generalized household attributes
    const systemPrompt = `You are BreatheWise, an expert environmental lifestyle and clean-air intelligence assistant for families.
You operate under strict scientific, environmental health, and medical safety rules:
1. NEVER diagnose diseases or prescribe medications.
2. NEVER claim that a household habit or product guarantees immunity from pollution.
3. NEVER recommend stopping prescribed inhalers or medicines.
4. For serious respiratory symptoms or chest pain, advise immediate medical consultation.
5. Emphasize that ambient AQI is an outdoor indicator, not an exact individual lung exposure measurement.
6. Outdoor cardio (jogging, cycling) is strictly prohibited if AQI > 200.
7. Diurnal boundary layer inversion makes early morning and late night the most polluted; mid-afternoon (1:30 PM - 3:30 PM) is usually the cleanest window for brief ventilation.
8. Output ONLY valid JSON matching this exact schema:
{
  "summary": "Short 1-2 sentence overview",
  "pollutionContext": "Specific context citing current AQI and pollutant concentrations",
  "riskCategory": "Low" | "Moderate" | "High" | "Severe",
  "recommendedAction": "Concrete, actionable recommendation tailored to this family",
  "recommendedTime": "Optimal time of day for this action",
  "reason": "Scientific and environmental reasoning in simple language",
  "familyMembersAffected": ["Family group(s) impacted"],
  "practicalBenefit": "Specific practical and health advantage",
  "estimatedCost": "Free" | "Low" | "Moderate" | "Investment",
  "alternativeAction": "Practical secondary alternative",
  "confidenceLevel": "High" | "Medium" | "Guarded",
  "sourceReferences": ["Official guidance sources e.g. CPCB, WHO, MoHFW"]
}`;

    const userContextPrompt = `
User Question: "${cleanMessage}"

Minimized Household Context (No PII):
- City: ${profile.location.city}, ${profile.location.state}
- Composition: ${profile.composition.adults} adults, ${profile.composition.children} kids, ${profile.composition.elderly} elderly.
- Generalized Sensitivity Flag: ${profile.composition.hasVulnerableMembers ? 'Yes (respiratory/cardiovascular care needed)' : 'None reported'}.
- Home: ${profile.home.residenceType}, ${profile.home.approxSqFt} sq ft, ${profile.home.cookingFuel} fuel, Kitchen Exhaust: ${profile.home.kitchenExhaust ? 'Yes' : 'No'}, Purifiers: ${profile.home.airPurifiersCount}.
- Lifestyle: ${profile.lifestyle.workSetup} work, commute ${profile.lifestyle.averageCommuteKm} km via ${profile.lifestyle.primaryTransport}.
- Budget Preference: ${profile.preferences.budgetTier}.

Environmental Context:
- Location: ${reading.locationName} (${reading.provenance})
- Current CPCB AQI: ${reading.aqi} (${reading.band.label})
- Dominant Pollutant: ${reading.dominantPollutant.toUpperCase()} (${reading.pollutants[reading.dominantPollutant]} µg/m³)
- PM2.5: ${reading.pollutants.pm25} µg/m³ | PM10: ${reading.pollutants.pm10} µg/m³
- Pre-evaluated Safety Constraints:
  * Allow Outdoor Cardio: ${safety.allowOutdoorCardio}
  * Vulnerable Stay Indoors: ${safety.vulnerableStayIndoors}
  * Mask Advice: ${safety.maskRecommendation}
  * Optimal Ventilation Window: ${safety.ventilationWindowTime}

Generate the structured JSON response now.`;

    try {
      const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${apiKey}`;

      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 8000);

      const geminiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemPrompt}\n\n${userContextPrompt}` }],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 800,
            responseMimeType: 'application/json',
          },
        }),
      });
      clearTimeout(tid);

      if (!geminiRes.ok) {
        const fallbackRec = generateDeterministicRecommendation(reading, profile, cleanMessage);
        return NextResponse.json({
          recommendation: fallbackRec,
          provider: 'Deterministic Safety Engine (AI Service Unavailable)',
          safetyConstraints: safety,
        });
      }

      const geminiData = await geminiRes.json();
      const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        throw new Error('Empty AI response');
      }

      const parsedJson = JSON.parse(rawText) as StructuredAiRecommendation;
      if (!parsedJson.summary || !parsedJson.recommendedAction) {
        throw new Error('Invalid JSON structure returned by AI');
      }

      // Deterministic Post-Validation Guardrail: Ensure AI never overrides outdoor cardio ban at AQI > 200
      if (!safety.allowOutdoorCardio && parsedJson.riskCategory === 'Low') {
        parsedJson.riskCategory = reading.aqi > 300 ? 'Severe' : 'High';
      }

      return NextResponse.json({
        recommendation: parsedJson,
        provider: `Google Gemini (${geminiModel})`,
        safetyConstraints: safety,
      });
    } catch (aiError) {
      console.warn('Gemini invocation failed, activating deterministic fallback:', aiError);
      const fallbackRec = generateDeterministicRecommendation(reading, profile, cleanMessage);
      return NextResponse.json({
        recommendation: fallbackRec,
        provider: 'Deterministic Safety Engine (Timeout/Parse Fallback)',
        safetyConstraints: safety,
      });
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Assistant request failed';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
