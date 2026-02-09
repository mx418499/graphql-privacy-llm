import type {
  PrivacyChecker,
  PrivacyDoc,
  PrivacyCheckResult,
} from './types.js';

export class LLMPrivacyChecker implements PrivacyChecker {
  private endpoint: string;
  private model: string;

  constructor(endpoint: string, model: string) {
    this.endpoint = endpoint;
    this.model = model;
  }

  async check(
    privacyDoc: PrivacyDoc,
    data: unknown
  ): Promise<PrivacyCheckResult> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.model,
        prompt: `
You are a privacy compliance checker.

Policies:
${JSON.stringify(privacyDoc, null, 2)}

Data:
${JSON.stringify(data, null, 2)}

Answer in exactly one word:
True (violation) or False (safe).
        `,
      }),
    });

    const text = await response.text();
    const normalized = text.trim().toLowerCase();

    return {
      violated: normalized.startsWith('true'),
      reason: normalized,
    };
  }
}
