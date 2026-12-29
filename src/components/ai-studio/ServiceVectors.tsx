import type { ReactNode } from 'react';

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 220" className="h-auto w-full max-w-[148px]" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = {
  stroke: 'rgba(255,255,255,0.88)',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const soft = {
  stroke: 'rgba(231,241,237,0.38)',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function FinanceVector() {
  return (
    <Frame>
      <rect x="38" y="34" width="92" height="124" rx="12" {...soft} />
      <rect x="78" y="52" width="108" height="132" rx="14" {...stroke} />
      <path d="M100 82h64M100 104h48M100 126h56" {...stroke} />
      <circle cx="168" cy="158" r="22" {...stroke} />
      <path d="M158 158.5 165 166l14-16" {...stroke} />
    </Frame>
  );
}

function SalesVector() {
  return (
    <Frame>
      <path d="M46 48h148l-28 42H74z" {...stroke} />
      <path d="M74 90h92l-18 34H92z" {...stroke} />
      <path d="M92 124h56l-12 28h-32z" {...stroke} />
      <circle cx="58" cy="168" r="10" {...soft} />
      <circle cx="120" cy="176" r="10" {...stroke} />
      <circle cx="184" cy="164" r="10" {...soft} />
      <path d="M68 168h42M130 174l44-8" {...soft} />
    </Frame>
  );
}

function SupportVector() {
  return (
    <Frame>
      <rect x="36" y="58" width="108" height="78" rx="18" {...stroke} />
      <path d="M62 136v22l24-22" {...stroke} />
      <path d="M58 86h64M58 106h42" {...stroke} />
      <rect x="108" y="92" width="96" height="70" rx="18" {...soft} />
      <path d="M176 162v18l-20-18" {...soft} />
      <circle cx="176" cy="58" r="16" {...stroke} />
      <path d="M176 50v10M171 58h10" {...stroke} />
    </Frame>
  );
}

function MarketingVector() {
  return (
    <Frame>
      <rect x="34" y="46" width="78" height="104" rx="12" {...soft} />
      <rect x="78" y="62" width="92" height="118" rx="14" {...stroke} />
      <path d="M96 88h56M96 108h40" {...stroke} />
      <rect x="96" y="126" width="56" height="34" rx="8" {...stroke} />
      <path d="M186 54v78" {...soft} />
      <path d="M176 64h28M176 84h20M176 104h24" {...soft} />
    </Frame>
  );
}

function EcommerceVector() {
  return (
    <Frame>
      <path d="M48 86h144l-12 86H60z" {...stroke} />
      <path d="M86 86V68a34 34 0 0 1 68 0v18" {...stroke} />
      <path d="M78 118h84" {...soft} />
      <rect x="92" y="132" width="56" height="24" rx="6" {...stroke} />
      <circle cx="186" cy="58" r="18" {...soft} />
      <path d="M178 58h16M186 50v16" {...soft} />
    </Frame>
  );
}

function IntegrationsVector() {
  return (
    <Frame>
      <circle cx="120" cy="110" r="22" {...stroke} />
      <circle cx="52" cy="62" r="16" {...stroke} />
      <circle cx="188" cy="62" r="16" {...stroke} />
      <circle cx="52" cy="162" r="16" {...soft} />
      <circle cx="188" cy="162" r="16" {...soft} />
      <path d="M66 72 102 98M174 72 138 98M66 152 102 122M174 152 138 122" {...stroke} />
      <path d="M68 62h104M52 78v68M188 78v68" {...soft} />
    </Frame>
  );
}

const vectors: Record<string, () => ReactNode> = {
  finance: FinanceVector,
  sales: SalesVector,
  support: SupportVector,
  marketing: MarketingVector,
  ecommerce: EcommerceVector,
  integrations: IntegrationsVector,
};

export default function ServiceVector({ id }: { id: string }) {
  const Vector = vectors[id] ?? IntegrationsVector;
  return <Vector />;
}
