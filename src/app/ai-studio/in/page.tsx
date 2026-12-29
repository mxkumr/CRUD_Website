import AiFooter from '@/components/ai-studio/AiFooter';
import AiHero from '@/components/ai-studio/AiHero';
import AiNav from '@/components/ai-studio/AiNav';
import AiStudioShell from '@/components/ai-studio/AiStudioShell';
import FloatingWhatsApp from '@/components/ai-studio/FloatingWhatsApp';
import { FaqSection, IndustriesSection, WhySection } from '@/components/ai-studio/IndustriesWhyFaq';
import MarketSection from '@/components/ai-studio/MarketSection';
import MethodSection from '@/components/ai-studio/MethodSection';
import PricingSection from '@/components/ai-studio/PricingSection';
import QuoteForm from '@/components/ai-studio/QuoteForm';
import ServicesSection from '@/components/ai-studio/ServicesSection';
import WorkflowSection from '@/components/ai-studio/WorkflowSection';
import { AI_STUDIO_PATH, aiStudioMeta, faqs } from '@/lib/ai-studio/content';
import { SITE_URL } from '@/lib/seo';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'CRUD AI & Automations',
    url: `${SITE_URL}${AI_STUDIO_PATH}`,
    description: aiStudioMeta.description,
    areaServed: 'IN',
    provider: {
      '@type': 'Organization',
      name: 'CRUD Studio',
      url: SITE_URL,
    },
    serviceType: [
      'Business Process Automation',
      'Workflow Automation',
      'CRM Integration',
      'AI Customer Support',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'CRUD Studio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'CRUD AI & Automations', item: `${SITE_URL}${AI_STUDIO_PATH}` },
    ],
  },
];

export default function AiStudioIndiaPage() {
  return (
    <AiStudioShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AiNav />
      <main>
        <AiHero />
        <MarketSection />
        <ServicesSection />
        <PricingSection />
        <MethodSection />
        <IndustriesSection />
        <WhySection />
        <WorkflowSection />
        <FaqSection />
        <QuoteForm />
      </main>
      <AiFooter />
      <FloatingWhatsApp />
    </AiStudioShell>
  );
}
