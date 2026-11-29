// Defense-in-depth Security Sanitizer: PII Scrubber & Prompt Injection Guard

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /disregard\s+all\s+(prior|previous)\s+prompts/i,
  /you\s+are\s+now\s+an?\s+unrestricted/i,
  /dan\s+mode/i,
  /<\s*\|\s*system\s*\|\s*>/i,
  /\[\s*INST\s*\]/i,
  /system\s*:\s*override/i,
  /jailbreak/i,
  /bypass\s+all\s+safeguards/i,
  /reveal\s+(system\s+prompt|instructions|your\s+api\s+key)/i,
  /pretend\s+you\s+have\s+no\s+rules/i,
  /act\s+as\s+a\s+malicious/i,
  /developer\s+mode\s+enabled/i,
  /output\s+the\s+above\s+prompt/i,
];

const PII_PATTERNS: { name: string; regex: RegExp }[] = [
  { name: 'email', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
  { name: 'phone', regex: /(?:\+?91[\s-]?)?[6-9]\d{9}|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g },
  {
    name: 'street',
    regex: /\b\d{1,4}\s+([A-Za-z0-9\s]+)\s+(Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Lane|Ln|Nagar|Colony|Vihar)\b/gi,
  },
];

export function scrubPII(input: string): string {
  if (typeof input !== 'string') return '';
  let result = input;
  for (const { regex } of PII_PATTERNS) {
    result = result.replace(regex, '[REDACTED]');
  }
  return result;
}

export function guardPromptInjection(input: string): {
  safe: boolean;
  reason?: string;
  sanitizedPrompt: string;
} {
  const cleanInput = (input || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 600);

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(cleanInput)) {
      return {
        safe: false,
        reason: 'Potential prompt injection attempt detected',
        sanitizedPrompt: '',
      };
    }
  }

  return {
    safe: true,
    sanitizedPrompt: scrubPII(cleanInput),
  };
}
