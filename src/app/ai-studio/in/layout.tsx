import type { Metadata } from 'next';
import { Manrope, Noto_Sans_Tamil } from 'next/font/google';
import { AI_STUDIO_PATH, aiStudioMeta } from '@/lib/ai-studio/content';
import { SITE_URL, siteConfig } from '@/lib/seo';

const manrope = Manrope({
  variable: '--font-ai-body',
  subsets: ['latin'],
});

const notoTamil = Noto_Sans_Tamil({
  variable: '--font-ai-tamil',
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
});

const canonical = `${SITE_URL}${AI_STUDIO_PATH}`;

export const metadata: Metadata = {
  title: { absolute: aiStudioMeta.title },
  description: aiStudioMeta.description,
  keywords: [
    'AI Automation Services India',
    'Business Process Automation India',
    'Workflow Automation Services',
    'Custom Business Automation',
    'AI Solutions for Indian Businesses',
    'CRM Integration Services',
    'Business Automation for SMEs',
  ],
  alternates: { canonical },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: canonical,
    siteName: 'CRUD AI & Automations',
    title: aiStudioMeta.ogTitle,
    description: aiStudioMeta.description,
    images: [{ url: `${SITE_URL}${AI_STUDIO_PATH}/opengraph-image`, width: 1200, height: 630, alt: aiStudioMeta.ogTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: aiStudioMeta.ogTitle,
    description: aiStudioMeta.description,
    images: [`${SITE_URL}${AI_STUDIO_PATH}/opengraph-image`],
  },
  robots: { index: true, follow: true },
};

export default function AiStudioLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${manrope.variable} ${notoTamil.variable}`}>{children}</div>;
}
