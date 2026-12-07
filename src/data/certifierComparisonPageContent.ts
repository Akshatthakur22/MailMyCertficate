export const CERTIFIER_COMPARISON_FAQS = [
  {
    question: 'Is MailMyCertificate a direct replacement for Certifier?',
    answer:
      'For bulk PDF generation and Gmail delivery from CSV or Google Sheets — yes, if you want a free, local-first tool. Certifier offers a managed verification portal, analytics, and CRM integrations that MailMyCertificate does not provide.',
  },
  {
    question: 'Which tool is better for privacy?',
    answer:
      'MailMyCertificate generates PDFs in your browser and keeps participant lists there. Its server only relays Sheets imports and Gmail sends, and stores names only if you turn on QR verification. Certifier is a cloud SaaS that processes data on their infrastructure — standard for hosted credential platforms.',
  },
  {
    question: 'Does Certifier have a free tier?',
    answer:
      'Certifier offers a limited free tier (historically around 250 certificates). MailMyCertificate has no per-certificate fees and no cap on total certificates (up to 400 rows per batch); Gmail sending follows Google quotas.',
  },
  {
    question: 'Can MailMyCertificate verify certificates with QR codes?',
    answer:
      'Yes, in a basic form. If you turn on the public verification URL for a QR field, each certificate gets a link that confirms the recipient name, certificate title and issue date. Certifier and similar platforms offer fuller credential management, such as recipient profiles, revocation workflows and analytics.',
  },
  {
    question: 'Which should hackathon organizers choose?',
    answer:
      'Choose MailMyCertificate if you need free bulk send from your Gmail with no signup and local data handling. Choose Certifier if you need branded verification portals and recipient analytics.',
  },
] as const;

export const CERTIFIER_COMPARISON_HOW_TO_STEPS = [
  {
    name: 'Define your requirements',
    text: 'List must-haves: verification portal, analytics, API, budget, and whether participant data can live in the cloud.',
  },
  {
    name: 'Evaluate privacy architecture',
    text: 'MailMyCertificate keeps merge data local; Certifier is multi-tenant SaaS with hosted issuance.',
  },
  {
    name: 'Compare total cost at your volume',
    text: 'Model certificate count per year including subscription tiers, not just per-batch fees.',
  },
  {
    name: 'Run a pilot batch',
    text: 'MailMyCertificate needs no account — upload a template and test with a 10-row CSV in minutes.',
  },
  {
    name: 'Choose delivery channel',
    text: 'Both support email delivery; MailMyCertificate sends from your Gmail via OAuth.',
  },
] as const;
