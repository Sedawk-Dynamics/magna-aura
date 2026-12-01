import { ASSOCIATION, CONTACT, INDUSTRIES, SITE } from '@/lib/site-data'

export type Faq = { question: string; answer: string }

/**
 * Common questions shown on the home page and published as FAQPage structured data.
 * Answers only restate facts that already appear elsewhere on the site.
 */
export const FAQS: Faq[] = [
  {
    question: 'What does Al-Noor Arabia Management Consulting do?',
    answer: `${SITE.name} is a management and technical consultancy based in Jeddah, Saudi Arabia. We provide ISO & integrated management systems, business & operational excellence, project management & engineering advisory, asset management & equipment reliability, food safety & quality management, and HSE & environmental sustainability consulting.`,
  },
  {
    question: 'Where is Al-Noor Arabia located and which areas do you serve?',
    answer: `Our office is in ${CONTACT.address.lines.join(', ')}. We support organizations across the Kingdom of Saudi Arabia.`,
  },
  {
    question: 'Which ISO standards can Al-Noor Arabia help with?',
    answer:
      'We support ISO 9001 (quality), ISO 14001 (environment), ISO 45001 (occupational health & safety), ISO 22000 and FSSC 22000 (food safety), ISO 27001 (information security), ISO 50001 (energy), ISO 55001 (asset management), ISO 22301 (business continuity), ISO 31000 (risk) and other management-system standards, including Integrated Management Systems (IMS) that combine several standards. We also support HACCP, BRCGS, HALAL and GLOBALG.A.P. readiness.',
  },
  {
    question: 'How do you help an organization prepare for ISO certification?',
    answer:
      'We start with a gap assessment and implementation plan, then develop the management-system documentation, support implementation with training and awareness, run internal audits and compliance reviews, and prepare your team for the certification audit. After certification we support surveillance audits and continual improvement.',
  },
  {
    question: 'What engineering and project advisory services do you offer?',
    answer:
      'We provide PMO and governance, project controls, project risk management, project QA/QC and contractor performance, completion and handover support, alongside specialized engineering advisory in wet infrastructure and hydraulic engineering, piping and electrical engineering, building firefighting mechanical engineering and industrial Management of Change (MOC).',
  },
  {
    question: 'Which industries does Al-Noor Arabia work with?',
    answer: `We work with organizations in ${INDUSTRIES.map((i) => i.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
  },
  {
    question: 'Is Al-Noor Arabia associated with Al-Noor International Consultants, Kuwait?',
    answer: `Yes. ${ASSOCIATION.text}`,
  },
  {
    question: 'How can I request a consultation?',
    answer: `Call ${CONTACT.phone.display}, message us on WhatsApp at ${CONTACT.whatsapp.display}, email ${CONTACT.email.display}, or use the enquiry form on our Contact page.`,
  },
]
