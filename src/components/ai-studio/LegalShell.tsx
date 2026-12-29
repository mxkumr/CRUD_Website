import type { ReactNode } from 'react';
import AiFooter from './AiFooter';
import AiNav from './AiNav';
import AiStudioShell from './AiStudioShell';

export default function LegalShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <AiStudioShell>
      <AiNav />
      <main className="ai-wrap py-16 md:py-24">
        <p className="ai-kicker">CRUD AI & Automations</p>
        {children}
      </main>
      <AiFooter />
    </AiStudioShell>
  );
}
