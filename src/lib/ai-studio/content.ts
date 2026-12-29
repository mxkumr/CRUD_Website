export const AI_STUDIO_PATH = '/ai-studio/in';

export const aiStudioMeta = {
  title: 'AI Automation Services India | CRUD AI & Automations',
  description:
    'CRUD AI & Automations helps Indian businesses eliminate repetitive work, connect existing software and build intelligent workflows. Business process automation, CRM integration and custom AI solutions.',
  ogTitle: 'CRUD AI & Automations — Business Process Automation for India',
} as const;

export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Services', href: '#services' },
  { label: 'Workflow Demos', href: '#workflows' },
  { label: 'Our Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const hero = {
  eyebrow: 'CRUD AI & Automations · India',
  headline: "India's Businesses Are Growing. Their Processes Should Too.",
  supporting:
    'We help businesses eliminate repetitive work, connect disconnected systems and build intelligent workflows that make everyday operations faster and more efficient.',
  primaryCta: 'Explore Automation Solutions',
  secondaryCta: 'Talk to Our Team',
} as const;

export const consultationBanner = {
  kicker: 'Free automation consultation',
  title: 'Have a repetitive business process slowing your team down?',
  body: "Let's identify what can be automated and how.",
  cta: 'Book Your Free Consultation',
} as const;

export const market = {
  eyebrow: 'The Indian opportunity',
  heading: 'India Is Digitising. The Next Step Is Intelligent Automation.',
  lede:
    'Many Indian businesses now use phones, payments and websites. The next step is making daily work faster, with less copying and chasing.',
  challenges: [
    { title: 'Scattered leads', line: 'Enquiries wait to be copied into a CRM.' },
    { title: 'Manual invoices', line: 'Finance retypes, chases and matches by hand.' },
    { title: 'Repeat data entry', line: 'The same details go into more than one app.' },
    { title: 'Split systems', line: 'Sales and accounts stay in separate tools.' },
    { title: 'Slow replies', line: 'Staff hunt across channels for answers.' },
    { title: 'Manual marketing', line: 'Approvals and reports still need chasing.' },
    { title: 'Spreadsheet reports', line: 'Weekly numbers are rebuilt from exports.' },
    { title: 'Employee admin', line: 'Onboarding and requests still eat hours.' },
  ],
  close: 'The next competitive advantage is not simply using AI. It is making your business operate smarter.',
} as const;

export type ResearchStat = {
  value: number;
  suffix: string;
  plain: string;
  picture: 'tools' | 'pay' | 'hands' | 'ai';
  source: string;
  href: string;
};

export const researchStats: ResearchStat[] = [
  {
    value: 53.8,
    suffix: '%',
    plain: 'About half of small businesses use a digital tool. Many still work offline.',
    picture: 'tools',
    source: 'India SME Forum / Meta, 2025',
    href: 'https://indiasmeforum.org/digishaastra/assets/docs/Final-META-Report-Card-2025.pdf',
  },
  {
    value: 90,
    suffix: '%',
    plain: 'Most small businesses already take digital payments.',
    picture: 'pay',
    source: 'SIDBI MSME study, 2025',
    href: 'https://www.sidbi.in/uploads/publicationreport/Understanding_Indian_MSME_sector_Progress_and_Challenges_13_05_25_Final.pdf',
  },
  {
    value: 28.8,
    suffix: '%',
    plain: 'About 3 in 10 factories still do most work by hand.',
    picture: 'hands',
    source: 'SIDBI Annual MSME Report 2025–26',
    href: 'https://www.cnbctv18.com/business/finance/india-msmes-face-rs-29-lakh-crore-credit-gap-despite-rising-digital-adoption-sidbi-20061505.htm',
  },
  {
    value: 13,
    suffix: '%',
    plain: 'Only a few companies use AI across the whole business.',
    picture: 'ai',
    source: 'KPMG in India, 2025',
    href: 'https://assets.kpmg.com/content/dam/kpmgsites/in/pdf/2025/12/generative-ai-survey-report-2025.pdf',
  },
];

export type ServiceItem = {
  title: string;
  line: string;
};

export type ServiceBlock = {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: ServiceItem[];
  industries: string;
};

export const services: ServiceBlock[] = [
  {
    id: 'finance',
    index: '01',
    title: 'Finance & Document Automation',
    summary:
      'Move invoices, expenses and approvals out of inboxes and spreadsheets, with validation and human sign-off where it matters.',
    items: [
      { title: 'Invoice generation and processing', line: 'Invoices created and checked without retyping.' },
      { title: 'Expense and payment tracking', line: 'Spend and payments recorded as they happen.' },
      { title: 'Purchase order processing', line: 'Purchase orders raised and passed on.' },
      { title: 'Document extraction', line: 'Key details pulled from invoices, forms and PDFs.' },
      { title: 'Data entry automation', line: 'Routine fields copied between systems.' },
      { title: 'Financial reporting', line: 'Regular reports built from existing records.' },
      { title: 'Approval workflows', line: 'The right person approves before the work moves on.' },
    ],
    industries: 'Finance teams, manufacturing, professional services, growing SMEs',
  },
  {
    id: 'sales',
    index: '02',
    title: 'Sales & Lead Automation',
    summary:
      'Capture leads from every channel, clean and qualify them, and keep CRM records current without repetitive admin.',
    items: [
      { title: 'Lead generation', line: 'New enquiries collected from every channel.' },
      { title: 'Lead enrichment', line: 'Missing details filled from approved sources.' },
      { title: 'Lead qualification and scoring', line: 'Leads ranked so the team focuses on good fits.' },
      { title: 'CRM synchronisation', line: 'CRM updated when a lead or deal changes.' },
      { title: 'Automated follow-ups', line: 'The next reminder sent without a manual chase.' },
      { title: 'Contact deduplication', line: 'Repeat contacts found before duplicates form.' },
      { title: 'Sales pipeline notifications', line: 'The owner alerted when a deal needs attention.' },
    ],
    industries: 'Real estate, education, agencies, B2B sales teams',
  },
  {
    id: 'support',
    index: '03',
    title: 'AI Customer Support',
    summary:
      'Respond faster across web and WhatsApp, route work to the right people, and keep humans in control of sensitive conversations.',
    items: [
      { title: 'Website AI assistants', line: 'Common questions answered, then handed off.' },
      { title: 'WhatsApp enquiry handling', line: 'Enquiries answered from approved replies.' },
      { title: 'Automated ticket classification', line: 'New requests sorted into the right queue.' },
      { title: 'Customer support routing', line: 'Each conversation sent to the right team.' },
      { title: 'Knowledge-based information retrieval', line: 'Approved answers found in existing documents.' },
      { title: 'Feedback processing', line: 'Feedback collected and turned into a follow-up.' },
    ],
    industries: 'Healthcare administration, retail, education, service businesses',
  },
  {
    id: 'marketing',
    index: '04',
    title: 'Marketing & Content Automation',
    summary:
      'Plan, draft, approve and publish content through a tracked workflow rather than scattered chats and folders.',
    items: [
      { title: 'Social content generation', line: 'Social posts drafted from a brief for review.' },
      { title: 'Image generation workflows', line: 'Image drafts prepared in the same content flow.' },
      { title: 'Content approval', line: 'Each piece held until the reviewer signs it off.' },
      { title: 'Publishing coordination', line: 'Approved content scheduled from one place.' },
      { title: 'Campaign reporting', line: 'Campaign results pulled into one summary.' },
      { title: 'Email marketing workflows', line: 'Email sequences prepared, approved and sent.' },
    ],
    industries: 'Marketing agencies, retail brands, education, professional services',
  },
  {
    id: 'ecommerce',
    index: '05',
    title: 'E-commerce & Operations',
    summary:
      'Connect storefronts, inventory, fulfilment and customer updates so orders do not stall between systems.',
    items: [
      { title: 'Shopify integrations', line: 'Orders and products synced without re-entry.' },
      { title: 'Order processing', line: 'New orders checked and passed onward.' },
      { title: 'Inventory synchronisation', line: 'Stock counts kept aligned across your systems.' },
      { title: 'Customer notifications', line: 'Customers told when an order status changes.' },
      { title: 'Fulfilment workflows', line: 'Paid orders passed to packing and dispatch.' },
      { title: 'Customer lifecycle automation', line: 'Follow-up after purchase and delivery.' },
    ],
    industries: 'Retail, D2C brands, distributors, e-commerce operators',
  },
  {
    id: 'integrations',
    index: '06',
    title: 'Custom Integrations & AI Agents',
    summary:
      'Join CRM, ERP, Google Workspace, Microsoft 365 and internal tools, then apply AI only where it improves a defined process.',
    items: [
      { title: 'CRM and ERP integrations', line: 'Customer and operations records kept in sync.' },
      { title: 'API and webhook integrations', line: 'Tools connected to send and receive updates.' },
      { title: 'Google Workspace and Microsoft 365', line: 'Mail, files and calendars used in the workflow.' },
      { title: 'Internal AI assistants', line: 'Staff helped with answers and routine work.' },
      { title: 'Business intelligence workflows', line: 'Operating numbers gathered into one report.' },
      { title: 'Multi-department automation', line: 'Work moves between teams without relays.' },
    ],
    industries: 'Multi-department businesses, institutions, operations-heavy organisations',
  },
];

export type WorkflowKind = 'existing' | 'proposed';

export type WorkflowDemo = {
  id: string;
  index: string;
  name: string;
  kind: WorkflowKind;
  industry: string;
  problem: string;
  steps: string[];
  notes: string[];
  explanations: { title: string; body: string }[];
  inputs: string[];
  outputs: string[];
  outcome: string;
  caution?: string;
};

export const workflows: WorkflowDemo[] = [
  {
    id: 'lead-processing',
    index: '01',
    name: 'Intelligent Lead Processing',
    kind: 'existing',
    industry: 'Sales teams, education, real estate, professional services',
    problem: 'Leads arrive through different sources and require manual organisation.',
    steps: [
      'Lead Sources',
      'Normalisation',
      'Validation',
      'Missing Information Detection',
      'Intelligent Extraction',
      'Deduplication',
      'CRM Check',
      'Enrichment',
      'Qualification',
      'Outreach Draft',
      'CRM Update',
      'Human Review',
    ],
    notes: [
      'Website forms, ads, marketplaces, email and WhatsApp enter one intake path.',
      'Names, phones and emails are cleaned into a consistent format.',
      'Phone numbers, emails and required fields are checked before a record is trusted.',
      'Incomplete records are flagged so the team can see what is still missing.',
      'Unstructured messages are parsed only if the source did not already provide clean fields.',
      'Existing contacts are matched so the same person is not created twice in the CRM.',
      'The incoming lead is compared with records already in the CRM.',
      'Missing company or role details can be filled from approved sources.',
      'Rules and scoring help the team focus on enquiries that match the business.',
      'A follow-up draft is prepared and held for a person to review.',
      'The CRM record is updated only after the prepared details are confirmed.',
      'Outreach drafts and CRM updates wait for a person to review before they go out.',
    ],
    explanations: [
      { title: 'Multiple input channels', body: 'Website forms, ads, marketplaces, email and WhatsApp are brought into one intake path.' },
      { title: 'Structured data validation', body: 'Phone numbers, emails and required fields are checked before a record is trusted.' },
      { title: 'AI extraction only when needed', body: 'Unstructured messages are parsed only if the source did not already provide clean fields.' },
      { title: 'Duplicate detection', body: 'Existing contacts are matched so the same person is not created twice in the CRM.' },
      { title: 'Contact enrichment', body: 'Missing company or role details can be filled from approved sources.' },
      { title: 'Lead qualification', body: 'Rules and scoring help the team focus on enquiries that match the business.' },
      { title: 'Human approval', body: 'Outreach drafts and CRM updates wait for a person to review before they go out.' },
    ],
    inputs: ['Form submissions', 'WhatsApp and email enquiries', 'Ad and marketplace leads', 'Existing CRM records'],
    outputs: ['Clean lead records', 'Duplicate flags', 'Qualification notes', 'Draft follow-ups for review'],
    outcome: 'A structured lead management pipeline that reduces manual handling.',
  },
  {
    id: 'social-pipeline',
    index: '02',
    name: 'Automated Social Media Content Pipeline',
    kind: 'existing',
    industry: 'Marketing agencies, retail brands, education, growing SMEs',
    problem: 'Content is planned, drafted, designed and published across disconnected tools, with little visibility of status or cost.',
    steps: [
      'Content Planning',
      'Draft Generation',
      'Image Prompt',
      'Creative Generation',
      'Asset Storage',
      'Approval',
      'Publishing',
      'Status Tracking',
    ],
    notes: [
      'Topics, channels and dates sit in one plan instead of scattered chats.',
      'First drafts are generated against brand notes, then edited by the team.',
      'The brief is turned into a prompt for the visual that will sit with the post.',
      'Creative prompts and generated assets stay attached to the same content item.',
      'Files are stored with names, versions and usage context.',
      'Reviewers can accept, request changes or hold a post before it is scheduled.',
      'Publishing happens only after approval, with channel-specific formatting.',
      'Generation cost, review time and publish status remain visible to the team.',
    ],
    explanations: [
      { title: 'Central content planning', body: 'Topics, channels and dates sit in one plan instead of scattered chats.' },
      { title: 'AI-assisted drafting', body: 'First drafts are generated against brand notes, then edited by the team.' },
      { title: 'Image generation', body: 'Creative prompts and generated assets stay attached to the same content item.' },
      { title: 'Asset management', body: 'Approved files are stored with names, versions and usage context.' },
      { title: 'Approval tracking', body: 'Reviewers can accept, request changes or hold a post before it is scheduled.' },
      { title: 'Publication coordination', body: 'Publishing happens only after approval, with channel-specific formatting.' },
      { title: 'Cost and timestamp tracking', body: 'Generation cost, review time and publish status remain visible to the team.' },
    ],
    inputs: ['Content calendar', 'Brand guidelines', 'Campaign briefs', 'Approval comments'],
    outputs: ['Draft posts', 'Creative assets', 'Approval history', 'Publish and status logs'],
    outcome: 'An organised content production and approval system.',
  },
  {
    id: 'prospecting',
    index: '03',
    name: 'Intelligent Business Prospecting',
    kind: 'existing',
    industry: 'B2B sales, agencies, manufacturing suppliers, professional services',
    problem: 'Prospect research is slow, repetitive and scattered across search results, websites and spreadsheets.',
    steps: [
      'Search Parameters',
      'Business Discovery',
      'Data Collection',
      'Deduplication',
      'Website Analysis',
      'Contact Extraction',
      'Social Profile Discovery',
      'Structured Export',
    ],
    notes: [
      'The team defines geography, sector and other filters before discovery begins.',
      'Public business listings are collected into a working set for review.',
      'Listing details are gathered into one working record for each business.',
      'Repeated businesses are removed before the list is used.',
      'Company sites are checked for services, locations and publicly listed contact routes.',
      'Only publicly available business contact details are extracted and organised.',
      'Public business profiles are noted where they help identify the company.',
      'The cleaned list can be exported for CRM import or human review.',
    ],
    explanations: [
      { title: 'Location and industry searches', body: 'The team defines geography, sector and other filters before discovery begins.' },
      { title: 'Business discovery', body: 'Public business listings are collected into a working set for review.' },
      { title: 'Website analysis', body: 'Company sites are checked for services, locations and publicly listed contact routes.' },
      { title: 'Public contact information', body: 'Only publicly available business contact details are extracted and organised.' },
      { title: 'Data organisation', body: 'Duplicates are removed and records are structured for sales use.' },
      { title: 'Exportable prospect lists', body: 'The cleaned list can be exported for CRM import or human review.' },
    ],
    inputs: ['Search criteria', 'Public business listings', 'Company websites', 'Public social profiles'],
    outputs: ['Deduplicated prospect records', 'Website notes', 'Public contact fields', 'Exportable lists'],
    outcome: 'Less manual prospect research and more organised sales prospecting.',
  },
  {
    id: 'invoice-reconciliation',
    index: '04',
    name: 'Invoice & Payment Reconciliation',
    kind: 'proposed',
    industry: 'Finance teams, manufacturing, distributors, professional services',
    problem: 'Invoices arrive as PDFs and emails, then wait for manual extraction, approval and matching against payments.',
    steps: [
      'Invoice Received',
      'Information Extraction',
      'Validation',
      'Duplicate Check',
      'Approval',
      'Payment Matching',
      'Exception Detection',
      'Accounting Update',
      'Report',
    ],
    notes: [
      'Invoice files are captured from email or upload and prepared for extraction.',
      'Key invoice fields are read from the document for the next checks.',
      'Vendor, tax, totals and required fields are checked against expected rules.',
      'Repeated invoice numbers or matching amounts are flagged before posting.',
      'Exceptions and higher-value invoices go to the right approver.',
      'Incoming payments are matched to open invoices where the data is clear.',
      'Mismatches, missing documents and failed matches alert the finance team.',
      'Cleared invoice and payment details are prepared for the accounting system.',
      'A reconciliation summary shows matched items, exceptions and remaining gaps.',
    ],
    explanations: [
      { title: 'Document processing', body: 'Invoice files are captured from email or upload and prepared for extraction.' },
      { title: 'Invoice validation', body: 'Vendor, tax, totals and required fields are checked against expected rules.' },
      { title: 'Duplicate detection', body: 'Repeated invoice numbers or matching amounts are flagged before posting.' },
      { title: 'Payment reconciliation', body: 'Incoming payments are matched to open invoices where the data is clear.' },
      { title: 'Approval routing', body: 'Exceptions and higher-value invoices go to the right approver.' },
      { title: 'Exception notifications', body: 'Mismatches, missing documents and failed matches alert the finance team.' },
    ],
    inputs: ['Invoice PDFs and images', 'Vendor master data', 'Bank or payment records', 'Approval rules'],
    outputs: ['Validated invoice records', 'Exception queue', 'Matched payments', 'Reconciliation report'],
    outcome: 'Improved visibility and reduced repetitive financial administration.',
  },
  {
    id: 'enquiry-appointments',
    index: '05',
    name: 'Customer Enquiry & Appointment Management',
    kind: 'proposed',
    industry: 'Clinics and hospitals (administration), education, professional services, real estate',
    problem: 'Enquiries arrive on multiple channels, responses are delayed, and appointments are coordinated by hand.',
    steps: [
      'Enquiry Received',
      'Classification',
      'Information Response',
      'Availability Check',
      'Department Routing',
      'Appointment Booking',
      'Confirmation',
      'Reminder',
      'Follow-up',
    ],
    notes: [
      'Website, phone notes, email and WhatsApp enquiries enter one queue.',
      'The system identifies the request type so it can be routed correctly.',
      'Routine questions can be answered from information the organisation has approved.',
      'Available slots are checked against the calendar rules the organisation already uses.',
      'The right team is informed when a booking or specialist review is required.',
      'A suitable slot is reserved once the request and availability are clear.',
      'Customers receive a booking confirmation after the appointment is set.',
      'A reminder is sent before the appointment.',
      'Missed appointments or unanswered questions can trigger a polite follow-up.',
    ],
    explanations: [
      { title: 'Multi-channel enquiry capture', body: 'Website, phone notes, email and WhatsApp enquiries enter one queue.' },
      { title: 'Intelligent classification', body: 'The system identifies the request type so it can be routed correctly.' },
      { title: 'Appointment coordination', body: 'Available slots are checked against the calendar rules the organisation already uses.' },
      { title: 'Department notifications', body: 'The right team is informed when a booking or specialist review is required.' },
      { title: 'Confirmation and reminders', body: 'Customers receive booking confirmation and a reminder before the appointment.' },
      { title: 'Follow-up automation', body: 'Missed appointments or unanswered questions can trigger a polite follow-up.' },
    ],
    inputs: ['Enquiry messages', 'Service catalogue', 'Calendar availability', 'Department routing rules'],
    outputs: ['Classified enquiries', 'Booked appointments', 'Confirmations and reminders', 'Follow-up tasks'],
    outcome: 'Faster enquiry handling and better coordination.',
    caution:
      'For healthcare examples, automation is limited to administration: scheduling, reminders and information routing. AI is not used to make clinical decisions or diagnose patients.',
  },
  {
    id: 'onboarding',
    index: '06',
    name: 'Employee Onboarding',
    kind: 'proposed',
    industry: 'Growing SMEs, institutions, multi-department organisations',
    problem: 'New-hire paperwork, account setup and department tasks are tracked in email threads and checklists.',
    steps: [
      'Hiring Approved',
      'Onboarding Request',
      'Document Collection',
      'Validation',
      'Missing Document Reminder',
      'Employee Record',
      'Department Notification',
      'Task Creation',
      'Completion Tracking',
    ],
    notes: [
      'An approved hire creates a single onboarding request with role and start date.',
      'The request records the role, department and start date for the rest of the flow.',
      'The employee receives a clear list of required documents and a place to submit them.',
      'Submitted files are checked for completeness against the agreed checklist.',
      'Missing items trigger a reminder rather than a manual chase.',
      'A draft employee record is prepared from the approved details.',
      'HR, IT and the hiring department receive the tasks they own.',
      'Internal tasks are opened for the people who need to complete onboarding work.',
      'Managers can see what is done, pending or blocked before day one.',
    ],
    explanations: [
      { title: 'Structured request', body: 'An approved hire creates a single onboarding request with role and start date.' },
      { title: 'Document collection', body: 'The employee receives a clear list of required documents and a place to submit them.' },
      { title: 'Validation', body: 'Submitted files are checked for completeness against the agreed checklist.' },
      { title: 'Reminders', body: 'Missing items trigger a reminder rather than a manual chase.' },
      { title: 'Internal coordination', body: 'HR, IT and the hiring department receive the tasks they own.' },
      { title: 'Completion tracking', body: 'Managers can see what is done, pending or blocked before day one.' },
    ],
    inputs: ['Offer approval', 'Role and department details', 'Employee documents', 'Internal task owners'],
    outputs: ['Employee record draft', 'Document status', 'Department tasks', 'Onboarding completion view'],
    outcome: 'A more organised employee onboarding process.',
  },
];

export const methodSteps = [
  {
    index: '01',
    title: 'Discovery Call',
    summary: 'Understand the business, existing tools and operational challenges.',
    crud: 'We listen to how work currently moves, which systems are in use, and where delays or rework appear.',
    client: 'Share the process as it actually runs, including exceptions, owners and the tools involved.',
    deliverable: 'A short discovery summary covering goals, constraints and candidate processes.',
  },
  {
    index: '02',
    title: 'Process Assessment',
    summary: 'Map the existing process and identify inefficiencies.',
    crud: 'We map steps, hand-offs, data sources and failure points, then identify what should stay manual.',
    client: 'Provide sample documents, access to walkthroughs, and confirmation of business rules.',
    deliverable: 'A process map with opportunities, risks and a recommended first workflow.',
  },
  {
    index: '03',
    title: 'Solution Design',
    summary: 'Design workflows, integrations, data flows, AI requirements and approval mechanisms.',
    crud: 'We design the target flow, integrations, approval points, notifications and exception handling.',
    client: 'Review the design, confirm owners, and agree what the system may and may not do automatically.',
    deliverable: 'A solution design covering workflow, systems, data and human review.',
  },
  {
    index: '04',
    title: 'Development & Integration',
    summary: 'Build the system and connect the required applications.',
    crud: 'We build the workflow, connect APIs or approved connectors, and configure AI only where it is justified.',
    client: 'Provide timely access, credentials through a secure channel, and sample records for build testing.',
    deliverable: 'A working automation connected to the agreed applications.',
  },
  {
    index: '05',
    title: 'Testing & Deployment',
    summary: 'Validate normal scenarios, exceptions, failure handling and security considerations.',
    crud: 'We test happy paths, missing data, duplicates, failed integrations and permission boundaries before go-live.',
    client: 'Participate in user acceptance checks and confirm go-live readiness.',
    deliverable: 'A tested deployment with known exceptions and rollback notes.',
  },
  {
    index: '06',
    title: 'Monitoring & Optimisation',
    summary: 'Monitor the system, resolve issues and improve performance.',
    crud: 'We watch runs, fix failures, and refine rules as volumes, tools or policies change.',
    client: 'Report operational changes and review results against the original process goals.',
    deliverable: 'Ongoing monitoring, issue handling and agreed improvements.',
  },
] as const;

export const pricingPlans = [
  {
    id: 'workflow',
    name: 'Workflow Automation',
    price: 'Starting at ₹35,000',
    blurb: 'A focused first automation for one or two processes.',
    features: [
      '1–2 custom workflows',
      'Up to 3 integrations',
      'Basic AI processing where appropriate',
      'Error handling and notifications',
      'Testing and deployment',
      'Documentation',
      '30-day support',
    ],
    cta: 'Request a Quote',
    featured: false,
  },
  {
    id: 'suite',
    name: 'Business Automation Suite',
    price: 'Starting at ₹85,000',
    blurb: 'Connected workflows across teams, with review points and monitoring.',
    features: [
      '3–6 connected workflows',
      'CRM and third-party integrations',
      'Intelligent AI processing',
      'Human approval mechanisms',
      'Monitoring and error recovery',
      'Documentation and team onboarding',
      '60-day support',
    ],
    cta: 'Request a Quote',
    featured: true,
  },
  {
    id: 'custom',
    name: 'Custom Automation Infrastructure',
    price: 'Custom Pricing',
    blurb: 'For complex requirements, multi-department implementations, enterprise integrations and custom AI systems.',
    features: [
      'Scoped after discovery',
      'Multi-department workflows',
      'Enterprise and internal system integrations',
      'Custom AI systems where they add value',
      'Security and approval design',
      'Documentation and handover',
    ],
    cta: 'Discuss Your Project',
    featured: false,
  },
] as const;

export const maintenancePlans = [
  { name: 'Essential', price: '₹5,000/month', detail: 'Monitoring, minor fixes and operational support for a smaller automation footprint.' },
  { name: 'Growth', price: '₹12,000/month', detail: 'Broader coverage for connected workflows, refinements and faster issue handling.' },
  { name: 'Enterprise', price: '₹25,000+/month', detail: 'Support for larger or more critical implementations. Scope is agreed separately.' },
] as const;

export const pricingNotes = [
  'Hosting and infrastructure',
  'AI usage',
  'Messaging API charges',
  'Third-party SaaS subscriptions',
  'Enrichment services',
  'Additional integrations and scope changes',
] as const;

export const industries = [
  {
    name: 'Education and universities',
    examples: ['Admission enquiry routing', 'Fee reminder workflows', 'Document collection', 'Counsellor follow-ups'],
  },
  {
    name: 'Hospitals and healthcare',
    examples: ['Appointment scheduling', 'Administrative enquiry handling', 'Report collection reminders', 'Internal department notifications'],
    note: 'Automation supports administration. It does not diagnose patients or make clinical decisions.',
  },
  {
    name: 'Manufacturing',
    examples: ['Purchase order processing', 'Vendor invoice capture', 'Inventory alerts', 'Production reporting packs'],
  },
  {
    name: 'Retail and e-commerce',
    examples: ['Order notifications', 'Inventory synchronisation', 'Return request routing', 'Customer follow-ups'],
  },
  {
    name: 'Marketing agencies',
    examples: ['Content approval pipelines', 'Campaign reporting', 'Lead intake from ads', 'Client status updates'],
  },
  {
    name: 'Real estate',
    examples: ['Portal lead capture', 'Site-visit scheduling', 'Document checklists', 'Broker follow-up reminders'],
  },
  {
    name: 'Logistics and distribution',
    examples: ['Dispatch notifications', 'Proof-of-delivery capture', 'Invoice matching', 'Exception alerts'],
  },
  {
    name: 'Professional services',
    examples: ['Client onboarding', 'Timesheet reminders', 'Proposal follow-ups', 'Matter or engagement status'],
  },
  {
    name: 'Growing SMEs',
    examples: ['Shared inbox triage', 'CRM hygiene', 'Weekly operations reports', 'Internal request tracking'],
  },
] as const;

export const differentiators = [
  { title: 'Designed around existing processes', body: 'We start with how your team already works, then automate the repetitive parts of that process.' },
  { title: 'Integration with current applications', body: 'CRM, accounting, WhatsApp, email, spreadsheets and internal tools can stay in place when they still serve the business.' },
  { title: 'AI where it adds genuine value', body: 'AI is used for extraction, classification or drafting when rules alone are not enough. It is not added for its own sake.' },
  { title: 'Human approval and escalation', body: 'Sensitive actions can wait for a person. Exceptions are routed rather than silently ignored.' },
  { title: 'Structured testing before deployment', body: 'Normal cases, missing data, duplicates and failed connections are checked before a workflow goes live.' },
  { title: 'Clear documentation', body: 'Your team receives a readable record of what the system does, what it needs, and how to handle exceptions.' },
  { title: 'Ongoing technical support', body: 'Automations need watching. Maintenance options keep monitoring and improvements available after launch.' },
  { title: 'One partner for connected systems', body: 'CRUD can connect design, software and automation work so the operating system of the business stays coherent.' },
] as const;

export const faqs = [
  {
    q: 'What is business process automation?',
    a: 'It is the practice of connecting steps, systems and people so repetitive work happens with less manual handling. A workflow can capture information, check it, update another application, notify someone, and wait for approval when needed.',
  },
  {
    q: 'Does my business need to replace existing software?',
    a: 'Usually no. Most projects start with the tools you already use. Replacement is considered only if a system cannot support the required process or integration.',
  },
  {
    q: 'Can CRUD connect multiple applications?',
    a: 'Yes. We connect applications through APIs, webhooks, approved connectors, email, spreadsheets and structured exports, depending on what each system allows.',
  },
  {
    q: 'Can you build custom AI assistants?',
    a: 'Yes, for defined business tasks such as answering from approved knowledge, classifying enquiries or drafting replies. Assistants are scoped with access limits and human escalation.',
  },
  {
    q: 'How long does implementation take?',
    a: 'A focused workflow can often be designed and deployed in a few weeks. Connected suites and custom infrastructure take longer because they involve more systems, rules and testing. We confirm a timeline after process assessment.',
  },
  {
    q: 'How do you handle data security?',
    a: 'We limit access to what the workflow needs, use the client’s approved accounts, avoid unnecessary data copies, and design permissions around roles. Specific controls are agreed during solution design.',
  },
  {
    q: 'Can we approve actions before they are executed?',
    a: 'Yes. Outreach, financial updates, publishing and other sensitive steps can pause for human approval.',
  },
  {
    q: 'What happens if an automation fails?',
    a: 'Workflows are designed with error handling and notifications. Failures are logged, the relevant person is alerted, and the item can be retried or handled manually.',
  },
  {
    q: 'Are hosting and AI usage included?',
    a: 'Implementation pricing covers the agreed build. Hosting, AI usage, messaging APIs, SaaS subscriptions and enrichment services may be billed separately.',
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Yes. Essential, Growth and Enterprise maintenance options are available. The final support scope is agreed separately for each engagement.',
  },
  {
    q: 'Can you automate an existing manual process?',
    a: 'Yes. That is the usual starting point. We map the current process, keep the steps that need judgement, and automate the repetitive handling around them.',
  },
  {
    q: 'How do I get a quotation?',
    a: 'Book a free consultation on WhatsApp or send the quote form on this page. We review the process, systems and scope, then share a quotation. The form prepares a WhatsApp message; you still need to press Send.',
  },
] as const;

export const quoteOptions = {
  industries: [
    'Education',
    'Healthcare',
    'Manufacturing',
    'Retail / E-commerce',
    'Marketing agency',
    'Real estate',
    'Logistics',
    'Professional services',
    'Other',
  ],
  companySizes: ['1–10', '11–50', '51–200', '201–1000', '1000+'],
  services: [
    'Finance & Document Automation',
    'Sales & Lead Automation',
    'AI Customer Support',
    'Marketing & Content Automation',
    'E-commerce & Operations',
    'Custom Integrations & AI Agents',
    'Not sure yet',
  ],
  budgets: [
    'Under ₹35,000',
    '₹35,000 – ₹85,000',
    '₹85,000 – ₹2,50,000',
    '₹2,50,000+',
    'Need guidance',
  ],
} as const;
