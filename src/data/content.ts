// ──────────────────────────────────────────────────────────────
// EDIT THIS FILE to update the portfolio. No other file needs changes.
// Anything wrapped in [Square Brackets] is a placeholder to replace.
// ──────────────────────────────────────────────────────────────

export const profile = {
  name: 'Niranjana Ravi',
  eyebrow: 'B.SC COMPUTER SCIENCE STUDENT · 2025–2027',
  tagline: 'Aspiring Cybersecurity Professional | Lifelong Learner',
  careerGoal: 'Cybersecurity Professional',
}

// Fill these in when available. Empty string = shown as "coming soon" (not clickable).
export const contact = {
  email: 'raviniranjana5@gmail.com',
  phone: '+91 90375 01928',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
  github: '', // e.g. 'https://github.com/your-username'
  // To make the form really deliver messages, create a free form at https://formspree.io
  // and paste its endpoint here, e.g. 'https://formspree.io/f/xxxxxxx'
  formEndpoint: '',
}

export const education = [
  {
    level: "Bachelor's Degree",
    title: 'B.Sc. Computer Science',
    period: '2025–2027',
    note: 'Currently pursuing undergraduate studies.',
    details: [['Institution', "Providence Women's College, Calicut (Autonomous)"]],
    current: true,
  },
  {
    level: 'Higher Secondary Education',
    title: 'BEM Girls Higher Secondary School',
    period: 'Completed in 2025',
    note: 'Qualification: Higher Secondary / Plus Two.',
    details: [
      ['Stream', 'Computer Science'],
      ['CGPA', '7.33 / 9'],
    ],
  },
  {
    level: 'Secondary Education',
    title: 'BEM Girls Higher Secondary School',
    period: 'Completed in 2023',
    note: 'Qualification: SSLC / Class 10.',
    details: [['CGPA', '7.83 / 9']],
  },
]

export type Level = 'Learning' | 'Beginner' | 'Practicing'

// Change `level` as you progress. Icon names map in Skills.tsx.
export const skillGroups: { title: string; icon: string; items: { name: string; level: Level }[] }[] = [
  {
    title: 'Cybersecurity Fundamentals',
    icon: 'shield',
    items: [
      { name: 'CIA Triad: Confidentiality, Integrity, Availability', level: 'Learning' },
      { name: 'Common Cyber Threats', level: 'Learning' },
      { name: 'Vulnerability Awareness', level: 'Learning' },
      { name: 'Authentication and Access Control', level: 'Learning' },
      { name: 'Security Best Practices', level: 'Learning' },
      { name: 'Cybersecurity Ethics', level: 'Learning' },
    ],
  },
  {
    title: 'Networking Fundamentals',
    icon: 'network',
    items: [
      { name: 'TCP/IP', level: 'Learning' },
      { name: 'DNS', level: 'Learning' },
      { name: 'HTTP and HTTPS', level: 'Learning' },
      { name: 'IP Addressing', level: 'Learning' },
      { name: 'Ports and Protocols', level: 'Learning' },
      { name: 'Basic Network Security', level: 'Learning' },
    ],
  },
  {
    title: 'Ethical Hacking & Security Tools',
    icon: 'terminal',
    items: [
      { name: 'Linux Fundamentals', level: 'Learning' },
      { name: 'Kali Linux', level: 'Learning' },
      { name: 'Nmap', level: 'Learning' },
      { name: 'Wireshark', level: 'Learning' },
      { name: 'Burp Suite', level: 'Learning' },
      { name: 'OWASP Top 10', level: 'Learning' },
      { name: 'Basic Vulnerability Assessment', level: 'Learning' },
    ],
  },
  {
    title: 'Programming & Technical Skills',
    icon: 'code',
    items: [
      { name: 'Python', level: 'Learning' },
      { name: 'HTML and CSS', level: 'Learning' },
      { name: 'JavaScript Fundamentals', level: 'Learning' },
      { name: 'SQL Fundamentals', level: 'Learning' },
      { name: 'Git and GitHub', level: 'Learning' },
      { name: 'Command-Line Basics', level: 'Learning' },
    ],
  },
  {
    title: 'Security Awareness',
    icon: 'lock',
    items: [
      { name: 'Phishing Detection', level: 'Learning' },
      { name: 'Password Security', level: 'Learning' },
      { name: 'Multi-Factor Authentication', level: 'Learning' },
      { name: 'Data Privacy', level: 'Learning' },
      { name: 'Secure Browsing', level: 'Learning' },
      { name: 'Social Engineering Awareness', level: 'Learning' },
    ],
  },
]

export type ProjectStatus = 'Suggested Project' | 'In Progress' | 'Completed'

// When a project is real: set status, add `github` and `details` links.
export const projects: {
  id: string
  title: string
  description: string
  tags: string[]
  status: ProjectStatus
  github: string
  details: string
  note?: string
}[] = [
  {
    id: '01',
    title: 'Password Strength Analyzer',
    description:
      'Build a small application that evaluates password strength using transparent rules and provides recommendations for stronger passwords.',
    tags: ['Python', 'Regular Expressions'],
    status: 'Suggested Project',
    github: '',
    details: '',
  },
  {
    id: '02',
    title: 'Phishing URL Awareness Checker',
    description:
      'Create an educational tool that checks URLs for suspicious characteristics and explains potential warning signs.',
    tags: ['Python', 'URL Parsing'],
    status: 'Suggested Project',
    github: '',
    details: '',
    note: 'Heuristic results are not a definitive verdict.',
  },
  {
    id: '03',
    title: 'Network Traffic Analysis Lab',
    description:
      'Analyze authorized sample network traffic using Wireshark and document protocols, observations, and security lessons.',
    tags: ['Wireshark', 'Networking'],
    status: 'Suggested Project',
    github: '',
    details: '',
  },
  {
    id: '04',
    title: 'Cybersecurity Awareness Website',
    description:
      'Develop a responsive educational website about phishing, password security, online privacy, and safe internet usage.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    status: 'Suggested Project',
    github: '',
    details: '',
  },
]

export type Status = 'Planned' | 'Learning' | 'Completed'

export const journey: { text: string; status: Status }[] = [
  { text: 'Strengthening computer science fundamentals', status: 'Learning' },
  { text: 'Learning networking and operating system basics', status: 'Learning' },
  { text: 'Practicing Python scripting', status: 'Learning' },
  { text: 'Exploring ethical hacking in authorized labs', status: 'Planned' },
  { text: 'Learning vulnerability assessment and security reporting', status: 'Planned' },
  { text: 'Building and documenting cybersecurity projects', status: 'Planned' },
  { text: 'Preparing for relevant certifications and internship opportunities', status: 'Planned' },
]

export type CertStatus = 'Considering' | 'In Progress' | 'Earned'

// Add real credentials here. Only mark 'Earned' when it truly is.
export const certifications: {
  name: string
  org: string
  date: string
  url: string
  status: CertStatus
}[] = [
  { name: '[Certification Name]', org: '[Issuing Organization]', date: '[Completion Date]', url: '', status: 'Considering' },
  { name: '[Certification Name]', org: '[Issuing Organization]', date: '[Completion Date]', url: '', status: 'Considering' },
  { name: '[Certification Name]', org: '[Issuing Organization]', date: '[Completion Date]', url: '', status: 'Considering' },
]

export const roadmap = [
  'Introductory cybersecurity course',
  'Networking fundamentals course',
  'Entry-level security certification',
  'Hands-on lab platform practice',
]
