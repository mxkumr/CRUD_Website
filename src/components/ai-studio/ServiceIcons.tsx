import type { ReactNode } from 'react';

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons: Record<string, ReactNode> = {
  'Invoice generation and processing': (
    <Glyph>
      <path d="M7 3.5h7.5L19 8v12.5H7z" />
      <path d="M14.5 3.5V8H19" />
      <path d="M10 12h6M10 15.5h4" />
    </Glyph>
  ),
  'Expense and payment tracking': (
    <Glyph>
      <rect x="3.5" y="6.5" width="17" height="12" rx="2" />
      <path d="M3.5 10h17" />
      <path d="M8 14.5h3" />
    </Glyph>
  ),
  'Purchase order processing': (
    <Glyph>
      <path d="M7 4.5h10v15H7z" />
      <path d="M9.5 8.5h5M9.5 12h5M9.5 15.5h3" />
    </Glyph>
  ),
  'Document extraction': (
    <Glyph>
      <path d="M8 4.5h6.5L18 8v11.5H8z" />
      <path d="M14.5 4.5V8H18" />
      <circle cx="11.5" cy="13.5" r="2.2" />
      <path d="M13.2 15.2 15.5 17.5" />
    </Glyph>
  ),
  'Data entry automation': (
    <Glyph>
      <rect x="3.5" y="7" width="17" height="10" rx="2" />
      <path d="M7 10.5h1.5M11 10.5h1.5M15 10.5H17M7 13.5h10" />
    </Glyph>
  ),
  'Financial reporting': (
    <Glyph>
      <path d="M4.5 19.5h15" />
      <path d="M7 16.5v-5M12 16.5V8M17 16.5v-8" />
    </Glyph>
  ),
  'Approval workflows': (
    <Glyph>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 12.2 11 14.7 15.6 9.6" />
    </Glyph>
  ),
  'Lead generation': (
    <Glyph>
      <circle cx="10" cy="9" r="3" />
      <path d="M4.8 18.5c.6-2.6 2.6-4 5.2-4s4.6 1.4 5.2 4" />
      <path d="M17.5 8.5v5M15 11h5" />
    </Glyph>
  ),
  'Lead enrichment': (
    <Glyph>
      <circle cx="10" cy="9" r="3" />
      <path d="M4.8 18.5c.6-2.6 2.6-4 5.2-4 1.2 0 2.3.3 3.2.9" />
      <path d="M16.2 13.2 17.5 16l2.8 1.3-2.8 1.3-1.3 2.8-1.3-2.8-2.8-1.3 2.8-1.3z" />
    </Glyph>
  ),
  'Lead qualification and scoring': (
    <Glyph>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </Glyph>
  ),
  'CRM synchronisation': (
    <Glyph>
      <path d="M7 8.5A6.5 6.5 0 0 1 18 10" />
      <path d="M18 7.5V10h-2.5" />
      <path d="M17 15.5A6.5 6.5 0 0 1 6 14" />
      <path d="M6 16.5V14h2.5" />
    </Glyph>
  ),
  'Automated follow-ups': (
    <Glyph>
      <path d="M5 7.5h14v9.5H9.5L5 20z" />
      <path d="M8.5 11h7M8.5 14h4.5" />
    </Glyph>
  ),
  'Contact deduplication': (
    <Glyph>
      <circle cx="9" cy="9" r="2.6" />
      <circle cx="15.5" cy="9.5" r="2.2" />
      <path d="M4.5 18c.5-2.3 2.2-3.6 4.5-3.6 1.4 0 2.6.5 3.4 1.4" />
      <path d="M14 18.5h5" />
    </Glyph>
  ),
  'Sales pipeline notifications': (
    <Glyph>
      <path d="M6.5 16.5h11l-1.2-2.1V11a4.3 4.3 0 0 0-8.6 0v3.4z" />
      <path d="M10.2 16.5a1.8 1.8 0 0 0 3.6 0" />
    </Glyph>
  ),
  'Website AI assistants': (
    <Glyph>
      <rect x="5" y="7" width="14" height="10" rx="3" />
      <path d="M9 11.5h.01M15 11.5h.01M9.5 14.5h5" />
      <path d="M12 7V4.5" />
    </Glyph>
  ),
  'WhatsApp enquiry handling': (
    <Glyph>
      <path d="M6 18.5 7.2 15A7 7 0 1 1 9.2 17z" />
      <path d="M9.2 11.2c.4 1.6 1.8 3 3.5 3.4" />
    </Glyph>
  ),
  'Automated ticket classification': (
    <Glyph>
      <path d="M4.5 12.5 12.5 4.5H19V11l-8 8z" />
      <circle cx="15.6" cy="8.4" r="1" />
    </Glyph>
  ),
  'Customer support routing': (
    <Glyph>
      <circle cx="6.5" cy="7" r="2" />
      <circle cx="17.5" cy="7" r="2" />
      <circle cx="12" cy="17.5" r="2" />
      <path d="M8.2 8.2 10.6 15.6M15.8 8.2 13.4 15.6" />
    </Glyph>
  ),
  'Knowledge-based information retrieval': (
    <Glyph>
      <path d="M5 6.5h6.5A2.5 2.5 0 0 1 14 9v10H7.5A2.5 2.5 0 0 0 5 21.5z" />
      <path d="M19 6.5h-5A2.5 2.5 0 0 0 11.5 9" />
      <path d="M8 11h3.5M8 14h2.5" />
    </Glyph>
  ),
  'Feedback processing': (
    <Glyph>
      <path d="M5 6.5h14v9H10l-5 3.5z" />
      <path d="M8.5 10.5h7M8.5 13h4" />
    </Glyph>
  ),
  'Social content generation': (
    <Glyph>
      <path d="M5 18.5 14.5 9l2.5 2.5L7.5 21H5z" />
      <path d="M13.2 7.7 15.7 5.2a1.6 1.6 0 0 1 2.3 2.3L15.5 10" />
    </Glyph>
  ),
  'Image generation workflows': (
    <Glyph>
      <rect x="4" y="5.5" width="16" height="13" rx="2" />
      <circle cx="9" cy="10" r="1.4" />
      <path d="M4.8 16.2 9 12.5l3 2.5 2.4-2 4.8 3.2" />
    </Glyph>
  ),
  'Content approval': (
    <Glyph>
      <path d="M7 4.5h10v15H7z" />
      <path d="M9.5 12.2 11.3 14l3.4-3.6" />
    </Glyph>
  ),
  'Publishing coordination': (
    <Glyph>
      <path d="M4.5 12 19.5 5.5 13 19.5l-1.6-5.4z" />
    </Glyph>
  ),
  'Campaign reporting': (
    <Glyph>
      <path d="M5 18.5V11M10 18.5V7.5M15 18.5v-5M20 18.5V9" />
    </Glyph>
  ),
  'Email marketing workflows': (
    <Glyph>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="m4.5 8 7.5 5.5L19.5 8" />
    </Glyph>
  ),
  'Shopify integrations': (
    <Glyph>
      <path d="M5 9.5h14l-1 10H6z" />
      <path d="M9 9.5V8a3 3 0 0 1 6 0v1.5" />
    </Glyph>
  ),
  'Order processing': (
    <Glyph>
      <path d="M4.5 8.5 12 4.5l7.5 4v9L12 21.5 4.5 17.5z" />
      <path d="M12 12.5v9M4.5 8.5 12 12.5l7.5-4" />
    </Glyph>
  ),
  'Inventory synchronisation': (
    <Glyph>
      <path d="M4.5 8.5h15v11h-15z" />
      <path d="M8 8.5V6.5h8v2" />
      <path d="M9 13h6" />
    </Glyph>
  ),
  'Customer notifications': (
    <Glyph>
      <path d="M6.5 16.5h11l-1.2-2.1V11a4.3 4.3 0 0 0-8.6 0v3.4z" />
      <path d="M10.2 16.5a1.8 1.8 0 0 0 3.6 0" />
    </Glyph>
  ),
  'Fulfilment workflows': (
    <Glyph>
      <path d="M3.5 15.5V8.5h10v7" />
      <path d="M13.5 11h4l3 3v1.5h-7" />
      <circle cx="7.5" cy="17" r="1.6" />
      <circle cx="16.5" cy="17" r="1.6" />
    </Glyph>
  ),
  'Customer lifecycle automation': (
    <Glyph>
      <path d="M7.5 8.5A6 6 0 0 1 18 11" />
      <path d="M18 8.5V11h-2.5" />
      <path d="M16.5 15.5A6 6 0 0 1 6 13" />
      <path d="M6 15.5V13h2.5" />
    </Glyph>
  ),
  'CRM and ERP integrations': (
    <Glyph>
      <rect x="3.5" y="5" width="7" height="6" rx="1.2" />
      <rect x="13.5" y="13" width="7" height="6" rx="1.2" />
      <path d="M10.5 8h3.2a2 2 0 0 1 2 2v3" />
    </Glyph>
  ),
  'API and webhook integrations': (
    <Glyph>
      <path d="M8 8.5 4.5 12 8 15.5" />
      <path d="M16 8.5 19.5 12 16 15.5" />
      <path d="M13.2 7 10.8 17" />
    </Glyph>
  ),
  'Google Workspace and Microsoft 365': (
    <Glyph>
      <rect x="4" y="4.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13" width="6.5" height="6.5" rx="1.2" />
    </Glyph>
  ),
  'Internal AI assistants': (
    <Glyph>
      <rect x="5" y="7" width="14" height="10" rx="3" />
      <path d="M9 11.5h.01M15 11.5h.01M9.5 14.5h5" />
      <path d="M12 7V4.5" />
    </Glyph>
  ),
  'Business intelligence workflows': (
    <Glyph>
      <circle cx="11" cy="11" r="5.5" />
      <path d="M15.2 15.2 19.5 19.5" />
      <path d="M9 12.5v-2M11 12.5V9M13 12.5v-3" />
    </Glyph>
  ),
  'Multi-department automation': (
    <Glyph>
      <circle cx="12" cy="6.5" r="2" />
      <circle cx="6.5" cy="16.5" r="2" />
      <circle cx="17.5" cy="16.5" r="2" />
      <path d="M12 8.5v3.2M10.4 13.2 7.8 15M13.6 13.2 16.2 15" />
    </Glyph>
  ),
};

export default function ServiceIcon({ name }: { name: string }) {
  return (
    icons[name] ?? (
      <Glyph>
        <circle cx="12" cy="12" r="7.5" />
      </Glyph>
    )
  );
}
