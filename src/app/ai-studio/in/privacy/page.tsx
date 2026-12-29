import type { Metadata } from 'next';
import { PrivacyBody } from '@/components/ai-studio/LegalBody';
import LegalShell from '@/components/ai-studio/LegalShell';
import { AI_STUDIO_PATH } from '@/lib/ai-studio/content';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Notice',
  description: 'How CRUD AI & Automations handles enquiry details submitted through WhatsApp.',
  path: `${AI_STUDIO_PATH}/privacy`,
});

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy notice">
      <PrivacyBody />
    </LegalShell>
  );
}
