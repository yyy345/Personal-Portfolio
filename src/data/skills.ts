export type SkillLevel = 'core' | 'experienced' | 'familiar'

export interface SkillItem {
  name: string
  level: SkillLevel
  description: string
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  items: SkillItem[]
}

export interface Capability {
  id: string
  title: string
  summary: string
  keywords: string[]
  relatedProjectIds: string[]
}

export interface TechnicalHighlight {
  id: string
  title: string
  projectId: string
  problem: string
  solution: string
  result: string
  keywords: string[]
}

export const capabilities: Capability[] = [
  {
    id: 'component-design',
    title: '组件封装',
    summary: '围绕 Message、Form、Provide/Inject 等场景沉淀组件 API 设计与复用能力。',
    keywords: ['Message', 'Form', 'Provide/Inject', '组件 API'],
    relatedProjectIds: ['tinyui']
  },
  {
    id: 'engineering',
    title: '工程化',
    summary: '使用 Vite、TypeScript、Vitest、VitePress 完成开发、测试与文档链路。',
    keywords: ['Vite', 'TypeScript', 'Vitest', 'VitePress'],
    relatedProjectIds: ['tinyui', 'frontiershop']
  },
  {
    id: 'request',
    title: '网络请求',
    summary: '具备 Axios 二次封装、Token 鉴权、Fetch 请求和 SSE 流式响应处理经验。',
    keywords: ['Axios', 'Token', 'Fetch', 'SSE'],
    relatedProjectIds: ['tinyui', 'frontiershop']
  },
  {
    id: 'business',
    title: '业务开发',
    summary: '能独立实现 SKU 联动、购物车、订单确认和结算等真实电商业务流程。',
    keywords: ['SKU', '购物车', '结算流程', '状态管理'],
    relatedProjectIds: ['frontiershop']
  },
  {
    id: 'ai-chat',
    title: 'AI 交互',
    summary: '接入 AI 对话助手，处理流式输出、请求状态和对话内容展示体验。',
    keywords: ['AI Chat', 'SSE', '流式响应', '状态管理'],
    relatedProjectIds: ['tinyui']
  }
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'framework',
    title: '前端框架',
    description: '用于构建单页应用、路由组织和全局状态管理。',
    items: [
      {
        name: 'Vue3',
        level: 'core',
        description: '熟悉 Composition API、组件通信、响应式状态和常见业务页面开发。'
      },
      {
        name: 'Vue Router',
        level: 'experienced',
        description: '用于页面路由、导航跳转和登录态相关的路由控制。'
      },
      {
        name: 'Pinia',
        level: 'experienced',
        description: '用于用户信息、购物车、订单等跨页面业务状态管理。'
      }
    ]
  },
  {
    id: 'language-build',
    title: '语言与构建',
    description: '用于提升项目类型约束、开发效率和构建体验。',
    items: [
      {
        name: 'TypeScript',
        level: 'core',
        description: '使用接口、类型约束和泛型提升数据结构与组件 API 的可维护性。'
      },
      {
        name: 'Vite',
        level: 'core',
        description: '用于 Vue 项目开发、组件库构建和文档站点工程配置。'
      }
    ]
  },
  {
    id: 'ui-style',
    title: 'UI 与样式',
    description: '用于组件样式组织、页面布局和业务 UI 快速开发。',
    items: [
      {
        name: 'Element Plus',
        level: 'experienced',
        description: '用于电商平台表单、弹窗、列表等常见后台或业务组件开发。'
      },
      {
        name: 'Tailwind CSS',
        level: 'experienced',
        description: '用于作品集页面的响应式布局、视觉系统和快速样式实现。'
      },
      {
        name: '组件封装',
        level: 'core',
        description: '关注 props、emits、slots、动态挂载和跨层级通信等组件设计能力。'
      }
    ]
  },
  {
    id: 'request',
    title: '网络请求',
    description: '用于接口联调、鉴权处理、错误兜底和流式内容展示。',
    items: [
      {
        name: 'Axios',
        level: 'core',
        description: '封装请求实例、拦截器、Token 注入、响应处理和错误提示。'
      },
      {
        name: 'Fetch',
        level: 'experienced',
        description: '用于组件库 AI 助手中的基础请求封装。'
      },
      {
        name: 'SSE',
        level: 'experienced',
        description: '用于 AI 对话助手的流式响应读取和内容逐步展示。'
      }
    ]
  },
  {
    id: 'test-docs',
    title: '测试与文档',
    description: '用于组件库质量保障、能力展示和使用说明沉淀。',
    items: [
      {
        name: 'Vitest',
        level: 'experienced',
        description: '为组件库核心逻辑和组件行为编写单元测试。'
      },
      {
        name: 'VitePress',
        level: 'experienced',
        description: '用于搭建 TinyUI 组件文档站点，展示组件用法和项目说明。'
      }
    ]
  },
  {
    id: 'engineering-practice',
    title: '工程实践',
    description: '用于提升项目结构清晰度、业务稳定性和用户体验。',
    items: [
      {
        name: '模块化',
        level: 'core',
        description: '按数据、组件、请求、状态等职责拆分项目结构。'
      },
      {
        name: '权限鉴权',
        level: 'experienced',
        description: '处理 Token 存储、请求携带、路由访问和登录态维护。'
      },
      {
        name: '性能优化',
        level: 'experienced',
        description: '通过图片懒加载、状态复用和请求封装改善页面加载与交互体验。'
      }
    ]
  }
]

export const technicalHighlights: TechnicalHighlight[] = [
  {
    id: 'message-command',
    title: 'Message 命令式调用',
    projectId: 'tinyui',
    problem: '普通组件调用方式不适合全局提示场景，使用体验不够直接。',
    solution: '通过函数式调用、动态挂载和实例管理实现命令式 Message 组件。',
    result: '提升全局提示组件的调用效率，并体现组件 API 设计能力。',
    keywords: ['命令式组件', '动态挂载', '组件封装']
  },
  {
    id: 'form-validation',
    title: 'Form 表单校验机制',
    projectId: 'tinyui',
    problem: '表单项需要统一管理校验规则、校验状态和错误信息。',
    solution: '结合 async-validator 封装表单校验流程，并通过组件通信收集表单项上下文。',
    result: '实现可复用的表单校验能力，降低业务表单重复代码。',
    keywords: ['Form', 'async-validator', '组件通信']
  },
  {
    id: 'provide-inject',
    title: 'Provide/Inject 跨层级通信',
    projectId: 'tinyui',
    problem: '深层组件需要访问上层上下文，逐层传递 props 会增加组件耦合。',
    solution: '使用 Provide/Inject 在父级组件和子级表单项之间共享上下文。',
    result: '降低跨层级通信成本，让组件结构更清晰。',
    keywords: ['Provide', 'Inject', '跨层级通信']
  },
  {
    id: 'sse-ai-chat',
    title: 'SSE AI 流式对话',
    projectId: 'tinyui',
    problem: 'AI 对话需要边接收边展示内容，普通请求难以体现流式体验。',
    solution: '使用 Fetch 与 SSE 处理流式响应，并维护对话内容与请求状态。',
    result: '实现更自然的 AI 对话助手交互体验。',
    keywords: ['Fetch', 'SSE', 'AI Chat']
  },
  {
    id: 'axios-auth',
    title: 'Axios 二次封装与 Token 鉴权',
    projectId: 'frontiershop',
    problem: '业务接口需要统一处理基础路径、Token 携带、错误提示和响应数据。',
    solution: '封装 Axios 实例，通过请求与响应拦截器集中处理鉴权和错误逻辑。',
    result: '减少重复请求代码，提高接口联调效率和项目可维护性。',
    keywords: ['Axios', 'Token', '拦截器']
  },
  {
    id: 'sku-linkage',
    title: 'SKU 规格联动',
    projectId: 'frontiershop',
    problem: '商品规格组合复杂，需要根据已选规格判断其他规格是否可选。',
    solution: '根据 SKU 数据维护规格组合状态，动态计算可选与不可选项。',
    result: '完成电商商品详情页的核心交互能力。',
    keywords: ['SKU', '规格联动', '电商业务']
  },
  {
    id: 'image-lazyload',
    title: '图片懒加载与性能优化',
    projectId: 'frontiershop',
    problem: '商品列表图片数量较多，一次性加载会影响首屏速度。',
    solution: '对商品图片进行懒加载处理，减少初始资源请求。',
    result: '优化列表页加载体验，提升页面可用速度。',
    keywords: ['图片懒加载', '性能优化', '商品列表']
  }
]

