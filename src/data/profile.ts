export interface ProfileAction {
  label: string
  href: string
  type: 'primary' | 'secondary' | 'ghost'
  external?: boolean
  download?: boolean
  downloadName?: string
}

export interface HeroCodeSnippet {
  role: string
  focus: string[]
  projects: string[]
  strengths: string[]
}

export interface ProfileExperience {
  company: string
  department: string
  position: string
  period: string
  summary: string
  keywords: string[]
}

export interface Profile {
  siteTitle: string
  name: string
  username: string
  photoUrl: string
  photoAlt: string
  role: string
  englishRole: string
  headline: string
  summary: string
  location: string
  expectedRoles: string[]
  availableTime: string
  email: string
  github: string
  resumeUrl: string
  resumeFileName: string
  heroTags: string[]
  heroCode: HeroCodeSnippet
  actions: ProfileAction[]
  experiences: ProfileExperience[]
}

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
const resumeFileName = '姚小凤-前端开发-简历.pdf'
const photoUrl = `${import.meta.env.BASE_URL}photo.png`

export const profile: Profile = {
  siteTitle: '姚小凤 · Frontend',
  name: '姚小凤',
  username: 'yyy345',
  photoUrl,
  photoAlt: '姚小凤证件照',
  role: '前端开发实习生',
  englishRole: 'Vue 3 / TypeScript',
  headline: '用 Vue 3 构建可复用、可交付的前端产品',
  summary:
    '目前专注于 Vue3 技术栈、组件封装与工程化实践，具备组件库开发、电商业务开发、网络请求封装和 AI 对话交互经验。',
  location: 'China',
  expectedRoles: ['前端开发实习', '前端工程师'],
  availableTime: '随时到岗',
  email: '1832429536@qq.com',
  github: 'https://github.com/yyy345',
  resumeUrl,
  resumeFileName,
  heroTags: [
    'Vue3',
    'TypeScript',
    'JavaScript',
    'Vite',
    'Pinia',
    'Axios',
    'Element Plus',
    'Vitest',
    'SSE',
    'Component Design'
  ],
  heroCode: {
    role: 'Frontend Developer',
    focus: ['Vue3', 'TypeScript', 'JavaScript'],
    projects: ['TinyUI', 'FrontierShop'],
    strengths: ['Engineering', 'Performance', 'AI Chat']
  },
  actions: [
    {
      label: '查看项目',
      href: '#projects',
      type: 'primary'
    },
    {
      label: '下载简历',
      href: resumeUrl,
      type: 'secondary',
      download: true,
      downloadName: resumeFileName
    },
    {
      label: 'GitHub',
      href: 'https://github.com/yyy345',
      type: 'ghost',
      external: true
    }
  ],
  experiences: [
    {
      company: '传音控股',
      department: '影像部',
      position: '实习生',
      period: '2024年6月 - 2024年8月',
      summary:
        '面向公司内部影像测试与竞品分析场景，搭建自动化测评前端系统，主要负责实现图片/ 视频样张对比平台和评测报告生成模块，有效提升内部影像测试的评审和报告交付效率',
      keywords: ['Vue3', 'Pinia', 'Vue Router', 'Element Plus']
    }
  ]
}
