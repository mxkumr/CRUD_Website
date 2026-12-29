import {
  consultationBanner,
  differentiators,
  faqs,
  hero,
  industries,
  maintenancePlans,
  market,
  methodSteps,
  navLinks,
  pricingNotes,
  pricingPlans,
  quoteOptions,
  researchStats,
  services,
  workflows,
  type ResearchStat,
  type ServiceBlock,
  type WorkflowDemo,
} from './content';

export type AiLang = 'en' | 'ta';

export type AiService = Omit<ServiceBlock, 'items'> & {
  items: { title: string; line: string; icon: string }[];
};

export type AiCopy = {
  lang: AiLang;
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
  };
  consultationBanner: {
    kicker: string;
    title: string;
    body: string;
    cta: string;
  };
  market: {
    eyebrow: string;
    heading: string;
    lede: string;
    challenges: { title: string; line: string }[];
    close: string;
  };
  researchStats: ResearchStat[];
  services: AiService[];
  workflows: WorkflowDemo[];
  methodSteps: {
    index: string;
    title: string;
    summary: string;
    crud: string;
    client: string;
    deliverable: string;
  }[];
  pricingPlans: {
    id: string;
    name: string;
    price: string;
    blurb: string;
    features: string[];
    cta: string;
    featured: boolean;
  }[];
  maintenancePlans: { name: string; price: string; detail: string }[];
  pricingNotes: { label: string; icon: string }[];
  industries: { name: string; examples: string[]; note?: string }[];
  differentiators: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  quoteOptions: {
    industries: string[];
    companySizes: string[];
    services: string[];
    budgets: string[];
  };
  ui: {
    whatWeAutomate: string;
    stuck: string;
    play: string;
    pause: string;
    source: string;
    servicesKicker: string;
    servicesHeading: string;
    servicesLede: string;
    discuss: string;
    previousService: string;
    nextService: string;
    serviceProgress: string;
    servicesLabel: string;
    pricingKicker: string;
    pricingHeading: string;
    pricingLede: string;
    maintenanceKicker: string;
    maintenanceHeading: string;
    maintenanceLede: string;
    pricingNotesKicker: string;
    pricingNotesLede: string;
    methodKicker: string;
    methodHeading: string;
    whatCrudDoes: string;
    whatYouContribute: string;
    whatYouReceive: string;
    startConsultation: string;
    methodLabel: string;
    industriesKicker: string;
    industriesHeading: string;
    industriesLede: string;
    whyKicker: string;
    whyHeading: string;
    faqKicker: string;
    faqHeading: string;
    workflowsKicker: string;
    workflowsHeading: string;
    workflowsLede: string;
    workflowsLabel: string;
    existingWorkflow: string;
    proposedWorkflow: string;
    currentStage: string;
    businessProblem: string;
    inputs: string;
    outputs: string;
    howFlowWorks: string;
    outcome: string;
    buildSimilar: string;
    runWorkflow: string;
    stepBack: string;
    runKey: string;
    contactKicker: string;
    contactHeading: string;
    contactLede: string;
    contactNote: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    industry: string;
    companySize: string;
    serviceRequired: string;
    existingSoftware: string;
    softwarePlaceholder: string;
    processToAutomate: string;
    estimatedBudget: string;
    additionalInfo: string;
    select: string;
    consentBefore: string;
    privacyNotice: string;
    consentAfter: string;
    prepareEnquiry: string;
    enquiryReady: string;
    enquiryPending: string;
    openWhatsApp: string;
    errorName: string;
    errorCompany: string;
    errorEmail: string;
    errorPhone: string;
    errorIndustry: string;
    errorSize: string;
    errorService: string;
    errorSoftware: string;
    errorProcess: string;
    errorBudget: string;
    errorConsent: string;
    freeConsultation: string;
    bookConsultation: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    footerBlurb: string;
    studioOf: string;
    studio: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
    chatWhatsApp: string;
    messageIntro: string;
    messageName: string;
    messageCompany: string;
    messageEmail: string;
    messagePhone: string;
    messageIndustry: string;
    messageSize: string;
    messageService: string;
    messageSoftware: string;
    messageProcess: string;
    messageBudget: string;
    messageNotes: string;
  };
  wa: {
    general: string;
    consultation: string;
    service: (serviceName: string) => string;
    workflow: (workflowName: string) => string;
    quotePlan: (planName: string) => string;
  };
  legal: {
    privacyTitle: string;
    privacy: string[];
    privacyContact: string;
    termsTitle: string;
    terms: string[];
  };
};

export const englishCopy: AiCopy = {
  lang: 'en',
  nav: navLinks.map((link) => ({ label: link.label, href: link.href })),
  hero: { ...hero },
  consultationBanner: { ...consultationBanner },
  market: {
    eyebrow: market.eyebrow,
    heading: market.heading,
    lede: market.lede,
    challenges: market.challenges.map((item) => ({ ...item })),
    close: market.close,
  },
  researchStats: researchStats.map((stat) => ({ ...stat })),
  services: services.map((service) => ({
    ...service,
    items: service.items.map((item) => ({ ...item, icon: item.title })),
  })),
  workflows: workflows.map((workflow) => ({
    ...workflow,
    steps: [...workflow.steps],
    notes: [...workflow.notes],
    explanations: workflow.explanations.map((item) => ({ ...item })),
    inputs: [...workflow.inputs],
    outputs: [...workflow.outputs],
  })),
  methodSteps: methodSteps.map((step) => ({ ...step })),
  pricingPlans: pricingPlans.map((plan) => ({ ...plan, features: [...plan.features] })),
  maintenancePlans: maintenancePlans.map((plan) => ({ ...plan })),
  pricingNotes: pricingNotes.map((note) => ({ label: note, icon: note })),
  industries: industries.map((industry) => ({
    name: industry.name,
    examples: [...industry.examples],
    note: 'note' in industry ? industry.note : undefined,
  })),
  differentiators: differentiators.map((item) => ({ ...item })),
  faqs: faqs.map((item) => ({ ...item })),
  quoteOptions: {
    industries: [...quoteOptions.industries],
    companySizes: [...quoteOptions.companySizes],
    services: [...quoteOptions.services],
    budgets: [...quoteOptions.budgets],
  },
  ui: {
    whatWeAutomate: 'What we automate',
    stuck: 'Where work still gets stuck',
    play: 'Play',
    pause: 'Pause',
    source: 'Source',
    servicesKicker: 'CRUD services',
    servicesHeading: 'Six operating areas. One connected way of working.',
    servicesLede:
      'Each engagement starts with a real process. The service names below describe where that work usually sits, not a catalogue of identical packages.',
    discuss: 'Discuss',
    previousService: 'Previous service',
    nextService: 'Next service',
    serviceProgress: 'Service progress',
    servicesLabel: 'CRUD services',
    pricingKicker: 'Pricing',
    pricingHeading: 'Clear starting points. Scope agreed after discovery.',
    pricingLede:
      'Figures are in Indian Rupees. Final quotations depend on process complexity, integrations and approval requirements.',
    maintenanceKicker: 'Maintenance',
    maintenanceHeading: 'Support after launch',
    maintenanceLede:
      'The final support scope is agreed separately. These monthly figures are starting points, not a fixed retainer for every system.',
    pricingNotesKicker: 'Pricing notes',
    pricingNotesLede: 'Third-party costs may be billed separately:',
    methodKicker: 'The CRUD automation method',
    methodHeading: 'From Your First Call to a Smarter Business.',
    whatCrudDoes: 'What CRUD does',
    whatYouContribute: 'What you contribute',
    whatYouReceive: 'What you receive',
    startConsultation: 'Start With a Free Consultation',
    methodLabel: 'Automation method steps',
    industriesKicker: 'Industries',
    industriesHeading: 'Automation Built Around Your Industry.',
    industriesLede:
      'The same discipline applies whether the organisation is a growing SME, a multi-campus institution or a multi-department operating company.',
    whyKicker: 'Why CRUD',
    whyHeading: 'A technology partner for the way your business already operates.',
    faqKicker: 'FAQ',
    faqHeading: 'Questions teams usually ask first.',
    workflowsKicker: 'Workflow demonstrations',
    workflowsHeading: 'Real Business Problems. Thoughtfully Automated.',
    workflowsLede:
      'Three of these flows are existing CRUD implementations. The others are proposed demonstration concepts, shown so you can see how a similar process could be designed. They are not presented as delivered client work.',
    workflowsLabel: 'Workflow demonstrations',
    existingWorkflow: 'Existing CRUD workflow',
    proposedWorkflow: 'Proposed demonstration concept',
    currentStage: 'Current stage',
    businessProblem: 'Business problem',
    inputs: 'Inputs',
    outputs: 'Outputs',
    howFlowWorks: 'How the flow works',
    outcome: 'Outcome.',
    buildSimilar: 'Build Something Similar',
    runWorkflow: 'Run',
    stepBack: 'Step back to the previous stage',
    runKey: 'RUN',
    backKey: 'BACK',
    contactKicker: 'Contact',
    contactHeading: 'Request a quotation on WhatsApp.',
    contactLede:
      'Share the process you want to improve. We prepare a structured enquiry, then open WhatsApp so you can review the message and press Send.',
    contactNote: 'This form does not submit to our servers. Your enquiry is only sent after you press Send in WhatsApp.',
    name: 'Name',
    company: 'Company',
    email: 'Email',
    phone: 'Phone',
    industry: 'Industry',
    companySize: 'Company size',
    serviceRequired: 'Service required',
    existingSoftware: 'Existing software',
    softwarePlaceholder: 'CRM, accounting, WhatsApp, spreadsheets…',
    processToAutomate: 'Process to automate',
    estimatedBudget: 'Estimated budget',
    additionalInfo: 'Additional information',
    select: 'Select',
    consentBefore: 'I agree that CRUD Studio may use these details to respond to my enquiry on WhatsApp. I have read the',
    privacyNotice: 'privacy notice',
    consentAfter: '.',
    prepareEnquiry: 'Prepare WhatsApp enquiry',
    enquiryReady: 'Your enquiry is prepared. Please press Send in WhatsApp.',
    enquiryPending: 'Nothing has been submitted yet. If WhatsApp did not open, use the button below.',
    openWhatsApp: 'Open WhatsApp again',
    errorName: 'Please enter your name.',
    errorCompany: 'Please enter your company.',
    errorEmail: 'Please enter a valid email.',
    errorPhone: 'Please enter a valid phone number.',
    errorIndustry: 'Please select an industry.',
    errorSize: 'Please select company size.',
    errorService: 'Please select a service.',
    errorSoftware: 'Please list the software you currently use.',
    errorProcess: 'Please describe the process to automate.',
    errorBudget: 'Please select a budget range.',
    errorConsent: 'Please confirm you agree to the privacy notice.',
    freeConsultation: 'Free Consultation',
    bookConsultation: 'Book a free consultation on WhatsApp',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    footerBlurb:
      'Business process automation for Indian organisations that want existing systems to work together, with human review where it matters.',
    studioOf: 'A service of The CRUD Studio',
    studio: 'Studio',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    rights: 'All rights reserved.',
    chatWhatsApp: 'Chat with CRUD Studio on WhatsApp',
    messageIntro: 'Hello CRUD Studio, I would like a quotation for business automation.',
    messageName: 'Name',
    messageCompany: 'Company',
    messageEmail: 'Email',
    messagePhone: 'Phone',
    messageIndustry: 'Industry',
    messageSize: 'Company size',
    messageService: 'Service required',
    messageSoftware: 'Existing software',
    messageProcess: 'Process to automate',
    messageBudget: 'Estimated budget',
    messageNotes: 'Additional information',
  },
  wa: {
    general:
      'Hello CRUD Studio, I am interested in understanding how business automation can improve my operations. I would like to book a free consultation.',
    consultation:
      'Hello CRUD Studio, I would like to book a free automation consultation. I have a repetitive business process I would like to discuss.',
    service: (serviceName) =>
      `Hello CRUD Studio, I am interested in your ${serviceName} solution. I would like to discuss my requirements and receive a quotation.`,
    workflow: (workflowName) =>
      `Hello CRUD Studio, I explored your ${workflowName} demonstration and would like to build something similar for my business.`,
    quotePlan: (planName) =>
      `Hello CRUD Studio, I am interested in your ${planName} offering. I would like to discuss my requirements and receive a quotation.`,
  },
  legal: {
    privacyTitle: 'Privacy notice',
    privacy: [
      'This notice explains how CRUD Studio handles information you choose to share when enquiring about CRUD AI & Automations.',
      'The quote form on this website does not send your details to a CRUD server. It prepares a WhatsApp message. Your information is shared with us only if you press Send in WhatsApp.',
      'We use enquiry details — such as name, company, contact information, industry and process notes — to respond, prepare a consultation and, if you proceed, to scope automation work.',
      'WhatsApp is operated by a third party. Messages you send are also subject to WhatsApp’s terms and privacy policy.',
      'We do not sell enquiry data. Access is limited to people who need it to respond to your request or deliver agreed work.',
    ],
    privacyContact: 'To ask about information you have shared, contact',
    termsTitle: 'Terms',
    terms: [
      'This website describes CRUD AI & Automations, a service of CRUD Studio. It is provided for information and to help you start a conversation about business automation.',
      'Workflow demonstrations marked as proposed concepts are illustrative. They are not claims that the same system has been delivered to a named customer.',
      'Prices shown are starting points in Indian Rupees. A quotation is issued after we understand the process, integrations and support requirements. Third-party costs such as hosting, AI usage, messaging APIs and SaaS subscriptions may be billed separately.',
      'A consultation or website enquiry does not create a contract. Project work begins only after scope, fees and responsibilities are agreed in writing.',
      'Market statistics on this website are drawn from published third-party research and are cited with sources. They describe surveyed groups, not every Indian business.',
    ],
  },
};
