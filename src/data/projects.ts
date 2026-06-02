export type ProjectLinkType = 'github' | 'preview' | 'detail'

export interface ProjectLink {
  label: string
  url: string
  type: ProjectLinkType
  external?: boolean
}

export interface Project {
  id: string
  name: string
  subtitle: string
  period: string
  description: string
  techStack: string[]
  highlights: string[]
  links: ProjectLink[]
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'tinyui',
    name: 'TinyUI 组件库',
    subtitle: 'Vue3 + TypeScript 组件库项目',
    period: '2025年12月 - 2026年4月',
    description:
      '基于 Vue3 + TypeScript 构建的前端组件库项目，覆盖组件封装、表单校验、命令式调用、文档站点与单元测试。',
    techStack: [
      'Vue3',
      'TypeScript',
      'Vite',
      'Vitest',
      'VitePress',
      'async-validator',
      'Fetch',
      'SSE'
    ],
    highlights: [
      '实现命令式 Message 组件，支持函数式调用与动态挂载',
      '封装 Form 表单校验能力，结合 async-validator 完成规则校验',
      '使用 Provide/Inject 实现跨层级组件通信，降低父子组件耦合',
      '接入 Fetch 与 SSE，实现 AI 对话助手的流式响应体验',
      '使用 VitePress 搭建组件文档，配合 Vitest 编写单元测试'
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/yyy345/TinyUI',
        type: 'github',
        external: true
      }
    ],
    featured: true
  },
  {
    id: 'frontiershop',
    name: 'FrontierShop 电商交易平台',
    subtitle: 'Vue3 电商业务项目',
    period: '2025年9月 - 2025年11月',
    description:
      '基于 Vue3 技术栈开发的电商交易平台，覆盖商品浏览、SKU 规格选择、购物车、鉴权与结算流程。',
    techStack: ['Vue3', 'Vite', 'Pinia', 'Vue Router', 'Element Plus', 'Axios'],
    highlights: [
      '实现 SKU 规格联动，支持不同商品规格组合的可选状态判断',
      '封装 Axios 请求模块，统一处理接口前缀、错误提示与 Token 鉴权',
      '使用 Pinia 管理用户、购物车和订单相关状态',
      '实现图片懒加载，优化商品列表加载体验',
      '完成购物车、订单确认、结算等核心交易链路'
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/yyy345/FrontierShop',
        type: 'github',
        external: true
      }
    ],
    featured: true
  }
]

export const featuredProjects = projects.filter((project) => project.featured)
