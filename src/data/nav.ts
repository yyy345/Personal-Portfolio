export type NavItemType = 'anchor' | 'external' | 'download'

export interface NavItem {
  id: string
  label: string
  href: string
  type: NavItemType
  external?: boolean
  highlight?: boolean
  downloadName?: string
}

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
const resumeFileName = '姚小凤-前端开发-简历.pdf'

export const navItems: NavItem[] = [
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    type: 'anchor'
  },
  {
    id: 'highlights',
    label: 'Cases',
    href: '#highlights',
    type: 'anchor'
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '#skills',
    type: 'anchor'
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '#experience',
    type: 'anchor'
  },
  {
    id: 'resume',
    label: 'Resume',
    href: resumeUrl,
    type: 'download',
    highlight: true,
    downloadName: resumeFileName
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/yyy345',
    type: 'external',
    external: true
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    type: 'anchor'
  }
]
