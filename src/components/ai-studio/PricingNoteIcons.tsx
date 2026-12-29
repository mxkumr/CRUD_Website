import type { ReactNode } from 'react';

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons: Record<string, ReactNode> = {
  'Hosting and infrastructure': (
    <Glyph>
      <rect x="4" y="4.5" width="16" height="6" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="6" rx="1.5" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01M11 7.5h5M11 16.5h5" />
    </Glyph>
  ),
  'AI usage': (
    <Glyph>
      <path d="M12 3.5 13.4 8l4.6 1.4L13.4 11 12 15.5 10.6 11 6 9.4 10.6 8z" />
      <path d="M18.2 14.2 19 16.5l2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8z" />
    </Glyph>
  ),
  'Messaging API charges': (
    <Glyph>
      <path d="M5 6.5h14v9.2H9.2L5 19z" />
      <path d="M8.5 10h7M8.5 13h4.5" />
    </Glyph>
  ),
  'Third-party SaaS subscriptions': (
    <Glyph>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M4 9h16" />
      <path d="M8 13h4" />
    </Glyph>
  ),
  'Enrichment services': (
    <Glyph>
      <ellipse cx="12" cy="7" rx="6.5" ry="2.4" />
      <path d="M5.5 7v4.2c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4V7" />
      <path d="M5.5 11.2V15.4c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4v-4.2" />
      <path d="M16.8 17.2v3.2M15.2 18.8h3.2" />
    </Glyph>
  ),
  'Additional integrations and scope changes': (
    <Glyph>
      <path d="M9.2 8.2 7.4 10a3.1 3.1 0 0 0 4.4 4.4l1.2-1.2" />
      <path d="M14.8 15.8 16.6 14a3.1 3.1 0 0 0-4.4-4.4L11 10.8" />
      <path d="M17.5 6.2v3.2M15.9 7.8h3.2" />
    </Glyph>
  ),
};

export default function PricingNoteIcon({ name }: { name: string }) {
  return (
    icons[name] ?? (
      <Glyph>
        <circle cx="12" cy="12" r="7.5" />
      </Glyph>
    )
  );
}
