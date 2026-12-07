export const CERTIFIER_COMPARISON_FAQS = [
  {
    question: 'What is the main difference between MailMyCertificate and Certifier?',
    answer:
      'MailMyCertificate is free and open source. PDF generation runs in your browser; public Sheets imports and Gmail delivery use backend requests. Certifier is a paid SaaS with features like verification portals and LMS integrations.',
  },
  {
    question: 'Does Certifier offer anything MailMyCertificate does not?',
    answer:
      'Yes. Certifier provides verifiable credential links, public verification portals, analytics dashboards, and enterprise LMS API integrations. MailMyCertificate focuses on fast, private, free certificate generation and delivery.',
  },
  {
    question: 'Is MailMyCertificate really free? Are there any limits?',
    answer:
      'It is free: MIT-licensed, no per-certificate fees, no account required. There are two practical limits: each batch takes up to 400 rows, and emailing is subject to your Gmail account\'s daily sending quota.',
  },
  {
    question: 'Which tool is better for privacy?',
    answer:
      'MailMyCertificate stores working rows in browser IndexedDB; public Sheets import passes through its backend and Gmail delivery sends recipient details and attachments through its API to Google. Certifier requires uploading recipient information to its cloud service for processing.',
  },
  {
    question: 'Can I switch from Certifier to MailMyCertificate?',
    answer:
      'Yes. Export your participant list as CSV from Certifier, design a new template (or reuse your exported design as PNG/JPG), and import everything into MailMyCertificate.',
  },
] as const;

export const CERTIFIER_COMPARISON_FEATURES = [
  {
    feature: 'Pricing',
    mailMyCertificate: 'Free forever (MIT open source)',
    certifier: 'Freemium with paid tiers',
  },
  {
    feature: 'Data processing',
    mailMyCertificate: 'Local browser (IndexedDB + Web Worker)',
    certifier: 'Cloud servers',
  },
  {
    feature: 'Open source',
    mailMyCertificate: 'Yes — full code on GitHub',
    certifier: 'No — proprietary',
  },
  {
    feature: 'Account required',
    mailMyCertificate: 'No',
    certifier: 'Yes',
  },
  {
    feature: 'Verification portal',
    mailMyCertificate: 'Basic, opt-in (QR link to a public record)',
    certifier: 'Yes — public verification links',
  },
  {
    feature: 'LMS integration',
    mailMyCertificate: 'Not yet available',
    certifier: 'Yes — API integrations',
  },
  {
    feature: 'Gmail delivery',
    mailMyCertificate: 'Yes — from your own account via OAuth',
    certifier: 'Uses Certifier email servers',
  },
  {
    feature: 'Export limits',
    mailMyCertificate: '400 rows per batch; no total cap',
    certifier: 'Tier-dependent',
  },
] as const;
