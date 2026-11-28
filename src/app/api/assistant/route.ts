import { NextRequest, NextResponse } from 'next/server';
import { generateDeterministicRecommendation, evaluateSafetyConstraints } from '@/lib/safety-rules-engine';
import { AirQualityReading, FamilyProfile, StructuredAiRecommendation } from '@/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, profile, reading } = body as {
      message: string;
      profile: FamilyProfile;
      reading: AirQualityReading;
    };

    if (!message || !profile || !reading) {
      return NextResponse.json(
        { error: 'Missing required parameters (message, profile, reading)' },
        { status: 400 }
      );
    }

    // Safety constraint pre-check
    const safety = evaluateSafetyConstraints(reading, profile);
    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key is provided, use deterministic engine immediately
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      const fallbackRec = generateDeterministicRecommendation(reading, profile, message);
      return NextResponse.json({
        recommendation: fallbackRec,
        provider: 'Deterministic Safety Engine (Rule-based Fallback)',
        safetyConstraints: safety,
      });
    }

    // Prepare system prompt for Gemini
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
User Question: "${message}"

Family Context:
- Name: ${profile.name}
- City: ${profile.location.city}, ${profile.location.state}
- Composition: ${profile.composition.adults} adults, ${profile.composition.children} kids, ${profile.composition.elderly} elderly.
- Vulnerabilities: ${profile.composition.hasVulnerableMembers ? profile.composition.vulnerableConditions.join(', ') : 'None reported'}.
- Home: ${profile.home.residenceType}, ${profile.home.approxSqFt} sq ft, ${profile.home.cookingFuel} fuel, Kitchen Exhaust: ${profile.home.kitchenExhaust ? 'Yes' : 'No'}, Purifiers: ${profile.home.airPurifiersCount}.
- Lifestyle: ${profile.lifestyle.workSetup} work, commute ${profile.lifestyle.averageCommuteKm} km via ${profile.lifestyle.primaryTransport}, exercise habit: ${profile.lifestyle.exerciseHabit}.
- Budget Preference: ${profile.preferences.budgetTier}.

Environmental Context:
- Location: ${reading.locationName}
- Current CPCB AQI: ${reading.aqi} (${reading.band.label})
- Dominant Pollutant: ${reading.dominantPollutant.toUpperCase()} (${reading.pollutants[reading.dominantPollutant]} µg/m³)
- PM2.5: ${reading.pollutants.pm25} µg/m³
- PM10: ${reading.pollutants.pm10} µg/m³
- Pre-evaluated Safety Constraints:
  * Allow Outdoor Cardio: ${safety.allowOutdoorCardio}
  * Vulnerable Stay Indoors: ${safety.vulnerableStayIndoors}
  * Mask Advice: ${safety.maskRecommendation}
  * Optimal Ventilation Window: ${safety.ventilationWindowTime}

Please generate the structured JSON response now.`;

    try {
      const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${apiKey}`;

      const geminiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemPrompt}\n\n${userContextPrompt}` }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!geminiRes.ok) {
        console.warn('Gemini API returned error status, falling back to deterministic engine');
        const fallback = generateDeterministicRecommendation(reading, profile, message);
        return NextResponse.json({
          recommendation: fallback,
          provider: 'Deterministic Safety Engine (API Fallback)',
          safetyConstraints: safety,
        });
      }

      const geminiData = await geminiRes.json();
      const rawText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        throw new Error('No content returned from Gemini');
      }

      const parsed: StructuredAiRecommendation = JSON.parse(rawText);

      // Validate critical safety fields
      if (!safety.allowOutdoorCardio && (parsed.recommendedAction.toLowerCase().includes('jog outdoors') || parsed.recommendedAction.toLowerCase().includes('run outside'))) {
        parsed.recommendedAction = 'Move your workout indoors. Outdoor cardio is prohibited under current AQI.';
        parsed.riskCategory = 'High';
      }

      return NextResponse.json({
        recommendation: parsed,
        provider: `GenAI (${geminiModel})`,
        safetyConstraints: safety,
      });
    } catch (apiErr) {
      console.warn('Error during Gemini API call, using deterministic fallback:', apiErr);
      const fallback = generateDeterministicRecommendation(reading, profile, message);
      return NextResponse.json({
        recommendation: fallback,
        provider: 'Deterministic Safety Engine (Resilience Fallback)',
        safetyConstraints: safety,
      });
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
