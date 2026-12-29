import type { Metadata } from 'next';
import LegalShell from '@/components/ai-studio/LegalShell';
import { TermsBody } from '@/components/ai-studio/LegalBody';
import { AI_STUDIO_PATH } from '@/lib/ai-studio/content';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Terms',
  description: 'Terms for using the CRUD AI & Automations website and requesting a consultation.',
  path: `${AI_STUDIO_PATH}/terms`,
});

export default function TermsPage() {
  return (
    <LegalShell title="Terms">
      <TermsBody />
    </LegalShell>
  );
}
