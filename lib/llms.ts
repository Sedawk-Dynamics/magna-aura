import { ABOUT, ASSOCIATION, CONTACT, INDUSTRIES, SITE, SOCIAL, WHY_US } from '@/lib/site-data'
import { SERVICES } from '@/lib/services'
import { ARTICLES, TOPICS } from '@/lib/insights'
import { KUWAIT_NAME, KUWAIT_URL } from '@/components/site/kuwait-link'
import { absoluteUrl } from '@/lib/seo-utils'
import { FAQS } from '@/lib/faq'

/** Plain-text summaries of the site for AI assistants (https://llmstxt.org). */

function header() {
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} (${SITE.arabicName}) is a management and technical consultancy headquartered in Jeddah, Kingdom of Saudi Arabia. Tagline: "${SITE.tagline}"`,
    '',
    '## Key facts',
    '',
    `- Location: ${CONTACT.address.lines.join(', ')}`,
    `- Serves: organizations across Saudi Arabia`,
    `- Phone: ${CONTACT.phone.display}`,
    `- WhatsApp: ${CONTACT.whatsapp.display}`,
    `- Email: ${CONTACT.email.display}`,
    `- Website: ${SITE.url}`,
    ...SOCIAL.map((s) => `- ${s.label}: ${s.href}`),
    `- International association: ${ASSOCIATION.text} (${KUWAIT_URL})`,
    `- Industries served: ${INDUSTRIES.map((i) => i.name).join('; ')}`,
    '',
  ]
}

export function llmsTxt() {
  return [
    ...header(),
    '## Services',
    '',
    ...SERVICES.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.intro}`),
    '',
    '## Company',
    '',
    `- [About Us](${absoluteUrl('/about')}): ${ABOUT.whoWeAre}`,
    `- [Contact Us](${absoluteUrl('/contact')}): Phone, WhatsApp, email and office address in Jeddah.`,
    `- [All services](${absoluteUrl('/services')}): Overview of the six consulting disciplines.`,
    '',
    '## Insights',
    '',
    ...ARTICLES.map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.excerpt}`),
    '',
    '## Optional',
    '',
    `- [Full site content for AI assistants](${absoluteUrl('/llms-full.txt')}): Detailed scope and deliverables of every service, team and company profile.`,
    '',
  ].join('\n')
}

export function llmsFullTxt() {
  const lines: string[] = [...header()]

  lines.push('## About', '', ABOUT.whoWeAre, '', `- Vision: ${ABOUT.vision}`, `- Mission: ${ABOUT.mission}`)
  lines.push(`- Values: ${ABOUT.values.join(', ')}`, '')

  lines.push('## Why clients choose Al-Noor Arabia', '')
  for (const w of WHY_US) lines.push(`- ${w.title}: ${w.text}`)
  lines.push('')

  lines.push('## Leadership and consultants', '')
  for (const m of ABOUT.team) {
    lines.push(`### ${m.name}, ${m.role}`, '')
    for (const c of m.credentials) lines.push(`- ${c}`)
    for (const s of m.summary) lines.push(`- ${s}`)
    lines.push('')
  }
  lines.push(`### Specialist network`, '', ABOUT.specialistsIntro, '')
  for (const sp of ABOUT.specialists) lines.push(`- ${sp.title} (${sp.years}): ${sp.points.join(', ')}`)
  lines.push('')

  lines.push('## Services', '')
  for (const s of SERVICES) {
    lines.push(`### ${s.title}`, '', `URL: ${absoluteUrl(`/services/${s.slug}`)}`, '', s.intro, '', s.overviewText, '')
    for (const g of s.groups) {
      lines.push(`#### ${g.title}`, '', g.summary, '')
      for (const item of g.items) {
        lines.push(`- ${item.title}${item.description ? `: ${item.description}` : ''}`)
        if (item.deliverables.length) lines.push(`  - Deliverables: ${item.deliverables.join('; ')}`)
      }
      lines.push('')
    }
    if (s.standards?.length) {
      lines.push(`Standards covered: ${s.standards.map((st) => `${st.code} (${st.label})`).join(', ')}`, '')
    }
    lines.push(`#### ${s.highlights.title}`, '', ...s.highlights.intro, '')
    for (const sec of s.highlights.sections) {
      lines.push(`- ${sec.heading}: ${sec.paragraphs.join(' ')}`)
    }
    lines.push('')
  }

  lines.push('## Frequently asked questions', '')
  for (const f of FAQS) lines.push(`### ${f.question}`, '', f.answer, '')

  lines.push('## Insights', '')
  for (const a of ARTICLES) {
    const topic = TOPICS.find((t) => t.id === a.topic)
    lines.push(`- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)})${topic ? ` (${topic.label})` : ''}: ${a.excerpt}`)
  }
  lines.push('', `${SITE.name} is formally associated with ${KUWAIT_NAME}.`, '')

  return lines.join('\n')
}
