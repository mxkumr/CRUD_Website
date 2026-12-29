'use client';

import { contact } from '@/lib/site-data';
import { useAiLang } from './AiLang';

export function PrivacyBody() {
  const { copy } = useAiLang();

  return (
    <>
      <h1 className="ai-display mt-4 text-4xl font-semibold">{copy.legal.privacyTitle}</h1>
      <div className="mt-8 max-w-2xl space-y-4 text-[0.98rem] leading-relaxed text-[#5F6F69]">
        {copy.legal.privacy.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          {copy.legal.privacyContact} {contact.email}.
        </p>
      </div>
    </>
  );
}

export function TermsBody() {
  const { copy } = useAiLang();

  return (
    <>
      <h1 className="ai-display mt-4 text-4xl font-semibold">{copy.legal.termsTitle}</h1>
      <div className="mt-8 max-w-2xl space-y-4 text-[0.98rem] leading-relaxed text-[#5F6F69]">
        {copy.legal.terms.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}
