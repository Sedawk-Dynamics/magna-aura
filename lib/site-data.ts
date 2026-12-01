import type { IconName } from '@/lib/icons'
import type { VisualKind } from '@/lib/visuals'

export const SITE = {
  name: 'Al-Noor Arabia Management Consulting',
  shortName: 'Al-Noor Arabia',
  arabicName: 'النور العربية للاستشارات الإدارية',
  url: 'https://alnoorarabia-consultants.com',
  description:
    'A management and technical consultancy based in Saudi Arabia, delivering ISO & management systems, project & engineering advisory, and asset management & reliability services for sustainable business performance.',
  tagline: 'From Compliance to Performance.',
}

export const CONTACT = {
  phone: { display: '+966 56 142 5145', href: 'tel:+966561425145' },
  whatsapp: { display: '+966 54 849 0871', href: 'https://wa.me/966548490871' },
  email: { display: 'info@alnoorarabia-consultants.com', href: 'mailto:info@alnoorarabia-consultants.com' },
  address: { lines: ['As Safa, Jeddah 23453', 'Kingdom of Saudi Arabia'] },
}

export type SocialLink = { network: 'linkedin' | 'facebook'; label: string; href: string }

export const SOCIAL: SocialLink[] = [
  {
    network: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ai-noor-arabia-management-consulting/',
  },
  {
    network: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597315370393',
  },
]

/** Brochure of the formally associated firm. Place the PDF at this path in /public. */
export const ASSOCIATION_BROCHURE_URL = '/documents/al-noor-kuwait-brochure.pdf'

export type NavItem = { label: string; href: string }

export const MAIN_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Insights & Resources', href: '/insights' },
  { label: 'Contact Us', href: '/contact' },
]

export const ASSOCIATION = {
  title: 'Our International Association',
  subtitle: 'Local Presence. International Experience.',
  headline: 'International Expertise. Focus on Saudi Arabia.',
  text: 'Al-Noor Arabia is formally associated with Al-Noor International Consultants, Kuwait, an established management consultancy providing consulting, auditing, training and business excellence services since 2010.',
  stats: [
    { value: '2010', label: 'Established', icon: 'CalendarDays' as IconName },
    { value: '300+', label: 'Customers served globally', icon: 'Users' as IconName },
    { value: '25+', label: 'Years of consulting experience among founding professionals', icon: 'Award' as IconName },
  ],
}

export const INDUSTRIES: { name: string; visual: VisualKind; icon: IconName }[] = [
  { name: 'Oil, Gas & Petrochemicals', visual: 'pipeline', icon: 'Droplet' },
  { name: 'Water, Wastewater & Utilities', visual: 'waves', icon: 'Waves' },
  { name: 'Manufacturing & Industrial Operations', visual: 'gears', icon: 'Factory' },
  { name: 'Construction & Infrastructure', visual: 'network', icon: 'Construction' },
  { name: 'Food & Hospitality', visual: 'shield', icon: 'UtensilsCrossed' },
  { name: 'Facilities & Asset Operations', visual: 'chart', icon: 'Building2' },
]

export const WHY_US: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Experienced Leadership',
    text: 'More than 25 years of professional experience in management systems, projects and operational assurance.',
    icon: 'Users',
  },
  {
    title: 'Multidisciplinary Expertise',
    text: 'Management, engineering and reliability capabilities brought together for integrated solutions.',
    icon: 'Cog',
  },
  {
    title: 'Specialized Technical Capabilities',
    text: 'Hydraulic engineering, piping, electrical engineering and rotating equipment reliability.',
    icon: 'Globe',
  },
  {
    title: 'Practical, Performance-Focused Solutions',
    text: 'Implementation support, technical excellence and measurable improvement.',
    icon: 'TrendingUp',
  },
  {
    title: 'International Association',
    text: 'Formally associated with Al-Noor International Consultants, Kuwait, bringing established international expertise to Saudi Arabia.',
    icon: 'Handshake',
  },
]

export type TeamMember = {
  name: string
  role: string
  /** Each entry is shown as one bullet point. */
  credentials: string[]
  /** Each entry is shown as one bullet point. */
  summary: string[]
  image: string
}

export type Specialist = {
  title: string
  icon: IconName
  /** Years and headline credential shown in the green tab. */
  years: string
  points: string[]
}

export const ABOUT = {
  intro:
    'A management and technical consultancy based in Saudi Arabia, delivering practical, value-driven solutions for sustainable business performance.',
  whoWeAre:
    'Al-Noor Arabia Management Consulting is a consultancy based in Saudi Arabia that provides management, technical and operational advisory services to help organizations improve performance, ensure compliance, manage risk and achieve sustainable growth across projects, operations and corporate functions.',
  vision:
    'To be a trusted consulting partner in Saudi Arabia, known for practical solutions, professional expertise and lasting client value.',
  mission:
    'To help organizations improve performance, ensure compliance and build operational excellence through professional, industry-focused consulting services.',
  values: [
    'Integrity & Professionalism',
    'Client Focus',
    'Excellence in Delivery',
    'Collaboration & Knowledge Sharing',
    'Sustainable Value',
  ],
  networkIntro: 'A blend of proven leadership and specialized technical expertise.',
  team: [
    {
      name: 'Mohammed Irfan',
      role: 'General Manager & Principal Consultant',
      credentials: [
        'Mechanical Engineer',
        'PMP® | PMI-RMP®',
        'Lean Six Sigma Black Belt',
        'IAM Certificate in Asset Management',
      ],
      summary: [
        'Over 25 years in project management, integrated management systems and operational excellence',
        'Expertise in risk management, project assurance and asset management',
      ],
      image: '/images/team/mohammed-irfan.jpg',
    },
    {
      name: 'Chowdary Mukhtar',
      role: 'Senior Piping Engineering Consultant',
      credentials: ['35+ years of industry experience', 'Piping engineering & technical advisory'],
      summary: [
        'Piping engineering, FEED and piping stress analysis',
        'Engineering design reviews and brownfield modifications',
        'Approximately 28 years of dedicated piping engineering experience on complex industrial projects',
      ],
      image: '/images/team/chowdary-mukhtar.jpg',
    },
    {
      name: 'Murugan',
      role: 'Senior Electrical Engineering & Project Management Consultant',
      credentials: ['30+ years of industry experience', 'Electrical engineering & industrial projects'],
      summary: [
        'Electrical engineering, industrial project management and engineering coordination',
        'Construction and commissioning',
        'Extensive experience supporting SABIC engineering and project activities',
      ],
      image: '/images/team/murugan.jpg',
    },
    {
      name: 'Razack Javed',
      role: 'Senior QA/QC, Inspection & Management Systems Consultant',
      credentials: ['35+ years of industry experience', 'NDT Level III | API 510 | IMS Lead Auditor'],
      summary: [
        'Quality assurance, quality control and technical inspection',
        'Project quality management and integrated management systems',
        'Industrial project assurance, inspection management and compliance',
      ],
      image: '/images/team/razack-javed.jpg',
    },
  ] satisfies TeamMember[],
  specialistsTitle: 'Specialized Technical Expertise. Practical Industry Solutions.',
  specialistsIntro:
    'Al-Noor Arabia is supported by a network of experienced technical specialists who provide project-based expertise across infrastructure engineering, equipment reliability, industrial HSE and process safety.',
  specialists: [
    {
      title: 'Wet Infrastructure, Water & Wastewater Engineering',
      icon: 'Droplet',
      years: 'Hydraulic & Water Infrastructure',
      points: [
        'WaterGEMS & HAMMER modelling',
        'Water & wastewater pumping',
        'Pump & pipeline FEED',
        'Treatment-plant RCA',
        'Asset condition & criticality',
        'MTBF/MTTR analysis',
        'Repair-or-replace evaluation',
        'Firefighting system design',
      ],
    },
    {
      title: 'Rotating Equipment & Reliability Engineering',
      icon: 'Settings',
      years: '20+ Years Experience',
      points: [
        'Machinery diagnostics',
        'Vibration & oil analysis',
        'Advanced condition monitoring',
        'BHGE, Emerson CSI & SKF',
        'FAT witnessing',
        'Equipment troubleshooting',
        'Reliability improvement',
        'Management of Change',
      ],
    },
    {
      title: 'HSE & Process Safety',
      icon: 'HardHat',
      years: '17+ Years | CSP & ASP (BCSP, USA)',
      points: [
        'Industrial HSE & process safety',
        'EHSS assurance',
        'Risk assessment & management',
        'Contractor safety',
        'Safety management systems',
        'Permit-to-work & LOTO',
        'HSE training & competency',
      ],
    },
  ] satisfies Specialist[],
}
