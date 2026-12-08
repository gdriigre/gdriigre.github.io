'use client';

/* oxlint-disable next/no-img-element */
/* oxlint-disable jsx-a11y/media-has-caption -- Both source videos include burned-in Chinese subtitles. */
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Globe, X, ZoomIn } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, WheelEvent as ReactWheelEvent } from 'react';

type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  className?: string;
};

type ProjectVideo = {
  src: string;
  poster: string;
  title: string;
  caption: string;
};

type ProjectDetail = {
  intro: string;
  goal: string;
  features: string[];
  featuresLabel?: string;
  process: string[];
  gallery: GalleryImage[];
  galleryClassName?: string;
  videos?: ProjectVideo[];
};

type Project = {
  number: string;
  title: string;
  category: string;
  stage: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  description: string;
  responsibility: string;
  tags: string[];
  liveUrl?: string;
  featured?: boolean;
  detail?: ProjectDetail;
};

type ProjectPreview = Pick<Project, 'image' | 'imageAlt' | 'imageClass'> & {
  windowTitle?: string;
};

type ProjectCollection = {
  title: string;
  category: string;
  stage: string;
  theme: 'web' | 'product' | 'video' | 'visual' | 'automation';
  description: string;
  responsibility: string;
  tags: string[];
  previewImages: ProjectPreview[];
  items: Project[];
};

type ShowcaseItem = Project | ProjectCollection;

const projects: Project[] = [
  {
    number: '01',
    title: '山海之间｜中国旅行灵感网页',
    category: '互动网页',
    stage: '已上线 · 可体验',
    liveUrl: 'https://gdriigre.github.io/shanhai-travel/',
    image: '/projects/web/shanhai-hero.jpg',
    imageAlt: '山海之间旅行灵感网页首屏，展示桂林漓江风光、照片填充英文大标题与目的地切换卡片',
    imageClass: 'project-image-web',
    description: '沉浸式中国旅行灵感网页，包含 10 处风光原位展开动效、照片填充大标题与 34 省区手绘交互地图。',
    responsibility: '视觉策划、交互动效、地图边界校准与全站上线部署',
    tags: ['HTML / CSS / JS', 'SVG 交互地图', '在线体验'],
    detail: {
      intro: '从「把中国山海做成一本可交互的旅行手记」出发，用原位卡片放大铺满背景、照片填充标题和手绘全国地图打造兼具审美与探索感的个人旅行网站。',
      goal: '在无重型框架的前提下，用原生前端与 AI 协同实现丝滑的风景切换动效、34 省区精准点击交互，并完成桌面与手机双端线上发布。',
      features: [
        '10 处风光卡片点击原位放大展开为全屏背景',
        '照片填充英文大标题与细腻入场排印动效',
        '34 省区全国手绘卡通地图 + 透明 SVG 边界精准校准',
        '支持省份检索、缩放拖拽、心情与季节灵感切换',
      ],
      process: [
        '确立深绿与暖金杂志感视觉基调与首屏圆角画框构图',
        '通过 AI 协同开发原位背景扩屏转场与照片文字遮罩',
        '逐区校准全国手绘地图与京津冀 SVG 点击边界并上线 GitHub Pages',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/web/shanhai-hero.jpg', alt: '山海之间首屏桂林漓江画面与 10 地切换卡片', caption: '首屏视觉 · 照片填充标题与 10 处风光卡片联动' },
        { src: '/projects/web/shanhai-map.jpg', alt: '山海之间全国手绘卡通旅行地图与省份检索', caption: '核心交互 · 34 省区手绘地图与精准边界点击' },
      ],
    },
  },
  {
    number: '02',
    title: 'VDIOSR｜宠物营养产品官网',
    category: '商业官网',
    stage: '已上线 · 可体验',
    liveUrl: 'https://gdriigre.github.io/vdiosr-pet-nutrition/',
    image: '/projects/web/vdiosr-hero.jpg',
    imageAlt: 'VDIOSR 宠物营养品牌官网首屏，展示视频背景与清晰产品定位',
    imageClass: 'project-image-web',
    description: '面向真实宠物健康业务的商业展示官网，涵盖视频背景首屏、三大营养产品矩阵、场景引导与一键联系。',
    responsibility: '官网信息架构、品牌视觉设计、AI 协同开发与正式上线',
    tags: ['React / Vite', '商业品牌官网', '在线体验'],
    detail: {
      intro: '围绕宠物健康电商业务打造的独立品牌官网，用克制的深浅对比、全屏视频首屏与清晰产品分类，把不同生命阶段的营养方案直观呈现给访客。',
      goal: '帮助客户快速区分植物营养、神经营养与关节养护三大产品方向，缩短了解产品到咨询沟通的路径。',
      features: [
        '全屏背景视频首屏，支持暂停与静音自由控制',
        '三大营养方向产品矩阵与瓶身三视图清晰展示',
        '按宠物日常状态与营养场景结构化引导浏览',
        '品牌理念展示与电话/邮箱一键复制咨询入口',
      ],
      process: [
        '梳理宠物健康产品卖点、三视图素材与合规表达边界',
        '结合 GPT / Claude 与 React + Vite 构建响应式品牌官网',
        '完成电脑与手机端适配测试并发布至 GitHub Pages 正式站',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/web/vdiosr-hero.jpg', alt: 'VDIOSR 宠物营养官网全屏视频首屏', caption: '品牌首屏 · 视频背景与核心价值主张' },
        { src: '/projects/web/vdiosr-products.jpg', alt: 'VDIOSR 三大宠物营养产品方向展示区', caption: '产品矩阵 · 三大营养方向与三视图展示' },
      ],
    },
  },
  {
    number: '03',
    title: '这一段路｜3D 空间回忆照片墙',
    category: '创意空间网页',
    stage: '已上线 · 可体验',
    liveUrl: 'https://gdriigre.github.io/university-memories-2023-2024/',
    image: '/projects/web/memories-space.jpg',
    imageAlt: '这一段路大学回忆 3D 空间照片墙全景，暖阳窗影背景中错落漂浮 143 张真实照片',
    imageClass: 'project-image-web',
    description: '将 143 张真实照片排布在可穿梭的 3D 空间画布中，支持 20 倍深度缩放、漂浮/球幕双模式、自动巡览与年份检索。',
    responsibility: '空间交互构思、素材批处理管线、前端实现与上线发布',
    tags: ['3D 空间交互', '143 张照片', '在线体验'],
    detail: {
      intro: '打破传统平面相册的网格限制，把 2023—2024 年 143 张珍贵照片与手绘置于暖光窗影的 3D 纵深空间里，让回忆可以像漫步一样放大穿梭。',
      goal: '兼顾大量图片加载流畅度与高倍深度缩放清晰度，提供自由拖拽、单图镜头聚焦、年份筛选与随机回忆等沉浸式体验。',
      features: [
        '143 张照片缩略图/高清图分层加载，拖动流畅不卡顿',
        '支持 20 倍以上深度缩放穿梭，点击单图镜头平滑靠近',
        '提供「漂浮 / 球幕」双空间形态与一键自动巡览',
        '支持 2023 / 2024 年份筛选、日期搜索、随机回忆与故事备份',
      ],
      process: [
        '编写 PowerShell + FFmpeg 批处理脚本自动生成分层 WebP 缩略图与索引',
        '结合 AI 协同实现 3D 景深排版、缩放坐标映射与平滑镜头动画',
        '完成双端手势缩放与交互验收并上线公网预览版',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/web/memories-space.jpg', alt: '这一段路 3D 空间照片墙暖光全景视图', caption: '全景空间 · 143 张回忆在暖光窗影中错落排布' },
        { src: '/projects/web/memories-zoom.jpg', alt: '这一段路照片墙深度缩放与单图聚焦状态', caption: '深度穿梭 · 缩放探索与年份筛选交互' },
      ],
    },
  },
  {
    number: '04',
    title: 'LIN｜电商平面设计作品集网页',
    category: '作品集网页',
    stage: '设计成品',
    image: '/projects/web/lin-hero.jpg',
    imageAlt: 'LIN 电商平面设计作品集首屏，深藏青与暖米金杂志感排版',
    imageClass: 'project-image-web',
    description: '深藏青与暖米金杂志感单页作品集网页，围绕家电电商视觉打造克制的高级排印、分类筛选与作品陈列。',
    responsibility: '杂志感视觉系统、单文件前端实现与响应式打磨',
    tags: ['杂志感排印', '作品集设计', '单页网页'],
    detail: {
      intro: '以现代杂志编辑美学为核心，采用深藏青、暖米白与古铜金建立沉稳质感，为电商平面设计师打造差异化的个人作品集网页。',
      goal: '在极轻量单文件架构下呈现高级衬线排版、清晰的数据背书与多品类家电作品筛选体验。',
      features: [
        '深藏青 + 暖米金高级杂志感视觉与衬线英文排印',
        '完整关于我、17 项技能标签与 4 项核心数据展示',
        '8 组电商视觉作品支持 4 个品类标签实时筛选',
        '单文件零外部框架依赖，打开即现、加载极快',
      ],
      process: [
        '提炼深藏青与暖金设计令牌（Design Tokens）与网格节奏',
        '结合 AI 协同编写单文件语义化 HTML/CSS/JS 与筛选交互',
        '逐屏校验排版留白、色彩对比度与展示细节',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/web/lin-hero.jpg', alt: 'LIN 作品集深藏青杂志感首屏', caption: '杂志首屏 · 深藏青与暖金排印风格' },
        { src: '/projects/web/lin-works.jpg', alt: 'LIN 作品集家电视觉分类筛选展示区', caption: '作品陈列 · 多品类电商视觉筛选浏览' },
      ],
    },
  },
  {
    number: '05',
    title: '创业项目库｜商业方向展示站',
    category: '内容展示站',
    stage: '原型完成',
    image: '/projects/web/startup-hero.jpg',
    imageAlt: '创业项目库首屏，深蓝网格背景搭配白色与琥珀金大标题',
    imageClass: 'project-image-web',
    description: '高对比工程网格风创业项目展示站，系统整理数字产品、视觉 IP 与乡村老房改造三大商业方向及落地方案。',
    responsibility: '内容策划、高对比视觉排版与 Next.js 页面实现',
    tags: ['Next.js / React', '高对比网格', '商业展示'],
    detail: {
      intro: '围绕「先把想法做成能被看见的生意」搭建的个人创业项目库，用强对比网格视觉把三个可持续变现的创作方向梳理成清晰案例。',
      goal: '把零散的想法沉淀为结构化服务说明、案例对比与商业合作入口，方便对外展示与持续扩充。',
      features: [
        '深蓝精密网格首屏 + 琥珀金高对比视觉标题',
        '三大创业方向（小程序网页 / 图文 IP / 老房改造获客）结构化卡片',
        '内置项目故事、变现路径与老房改造前后对比图文模块',
        '基于 React / Next.js 构建，支持后续快速扩展新项目入库',
      ],
      process: [
        '梳理三个创业方向的服务范围、目标客群与转化路径',
        '确立杂志编号（ISSUE 001）+ 高对比工程网格视觉规范',
        '使用 AI 协同完成 React 组件编写、图文编排与双端预览',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/web/startup-hero.jpg', alt: '创业项目库高对比深蓝网格首屏', caption: '首屏视觉 · 高对比网格与 ISSUE 编号排版' },
        { src: '/projects/web/startup-projects.jpg', alt: '创业项目库三大方向与首批项目文案展示', caption: '内容结构 · 三大方向卡片与改造案例对比' },
      ],
    },
  },
  {
    number: '06',
    title: '小达朝饭 · 家庭点菜小程序',
    category: '微信小程序',
    stage: '已上线',
    image: '/projects/xiaoda-ordering.webp',
    imageAlt: '小达朝饭点菜小程序首页，展示湖南家常菜、口味分类和点菜入口',
    imageClass: 'project-image-ordering',
    description: '为家人朋友制作的点菜小程序，包含 18 道湖南家常菜、辣度选择、收藏和多人共享菜单。',
    responsibility: '需求设计、视觉方向、GPT / Claude 协同开发与上线推进',
    tags: ['微信原生', 'CloudBase', 'AI Coding'],
    detail: {
      intro: '从“今天吃什么”这个真实需求出发，把选菜、口味和家庭菜单放进一个轻量的小程序里，并完成线上发布。',
      goal: '减少来回问菜和重复确认，让家人能直观看菜、选辣度，并共同维护当天菜单。',
      features: ['18 道湖南家常菜分类浏览', '每份菜可单独选择辣度', '菜品详情与食材说明', '收藏、共享与菜单确认流程'],
      process: ['梳理家庭点菜场景与信息层级', '确定暖色餐饮视觉和卡片交互', '结合 GPT / Claude 与微信云开发完成编码、调试与上线'],
      galleryClassName: 'is-portrait',
      gallery: [
        { src: '/projects/xiaoda-ordering.webp', alt: '小达朝饭首页与菜品列表', caption: '首页 · 分类浏览与家庭菜单', className: 'detail-image-top' },
        { src: '/projects/details/ordering-detail.webp', alt: '农家小炒肉菜品详情', caption: '菜品详情 · 食材与口味说明' },
        { src: '/projects/details/ordering-spice.webp', alt: '小达朝饭辣度选择弹窗', caption: '关键交互 · 单独选择辣度' },
      ],
    },
  },
  {
    number: '07',
    title: 'Manio · 美甲选款小程序',
    category: '交互产品',
    stage: '原型完成',
    image: '/projects/manio-nail.webp',
    imageAlt: 'Manio 美甲小程序首页，展示粉紫色选款界面和美甲分类',
    imageClass: 'project-image-nail',
    description: '用左侧分类与右侧浏览组织美甲款式，串联搜索、收藏、心动清单和预约流程。',
    responsibility: '产品结构、视觉方向与 AI 协同开发',
    tags: ['微信小程序', 'UI / UX', '预约流程'],
    detail: {
      intro: '围绕“快速找到喜欢的款式”设计选款体验，用粉紫色视觉和清晰分类降低浏览成本。',
      goal: '把灵感查找、收藏、加入清单和预约意向串成一条完整体验路径。',
      features: ['款式搜索与多分类筛选', '收藏和心动清单', '款式详情与价格展示', '门店、时间与美甲师预约流程'],
      process: ['整理选款、服务和个人中心结构', '建立品牌色、角色形象和卡片规范', '制作可操作网页原型并逐项验收'],
      galleryClassName: 'is-portrait',
      gallery: [
        { src: '/projects/manio-nail.webp', alt: 'Manio 美甲选款首页', caption: '选款首页 · 分类、搜索与推荐', className: 'detail-image-top' },
        { src: '/projects/details/nail-cat-eye.webp', alt: 'Manio 猫眼款式内容图', caption: '内容素材 · 猫眼款式' },
      ],
    },
  },
  {
    number: '08',
    title: '机车图鉴 · 智能选车',
    category: '内容型产品',
    stage: '持续迭代',
    image: '/projects/moto-catalog.webp',
    imageAlt: '科技科幻风机车图鉴车型详情页，展示车型图片、参数和配色选择',
    imageClass: 'project-image-moto',
    description: '围绕品牌、车系和车型详情搭建机车图鉴，当前整理至 12 个品牌、160 款车型，并加入智能选车与车型对比。',
    responsibility: '需求规划、内容整理、AI 素材与开发验收',
    tags: ['产品策划', 'AIGC', '数据整理'],
    detail: {
      intro: '把分散的品牌、车型图片和参数整理成统一图鉴，并用问答方式帮助用户缩小选车范围。',
      goal: '让用户从品牌浏览进入车型详情，再通过预算和用途等条件完成智能筛选与对比。',
      features: ['12 个品牌与 160 款车型资料', '车型图片、配色与完整参数', '预算导向的智能选车问答', '车型收藏与横向对比'],
      process: ['建立品牌和车型数据结构', '统一科技感界面与图片规格', '持续补充素材并进行页面验收'],
      galleryClassName: 'is-portrait',
      gallery: [
        { src: '/projects/moto-catalog.webp', alt: '机车图鉴车型展示页', caption: '车型展示 · 配色与基础参数' },
        { src: '/projects/details/moto-selector.webp', alt: '机车图鉴智能选车预算问题', caption: '智能选车 · 预算问答流程' },
        { src: '/projects/details/moto-detail.webp', alt: 'Ninja 500 车型详情与完整参数', caption: '车型详情 · 图片与完整参数' },
      ],
    },
  },
  {
    number: '09',
    title: '自研 AI Agent Skills 实战库 · 3 套复用技能',
    category: 'AI Agent Skills',
    stage: '投入复用',
    image: '/projects/skills/ai-skills-architecture.svg',
    imageAlt: '自研 AI Agent Skills 实战库架构图，展示诗意撕纸照片、猫狗视频 AI 再创作与视频退审精准改词 3 套技能',
    imageClass: 'project-image-skills',
    description: '将图像风格化、即梦猫狗视频再创作与短视频退审等字数改词沉淀为 3 套标准 AI Agent Skills，含母版、合规词库与 Python 字数校验脚本。',
    responsibility: '工作流抽象、SKILL.md 规范编写、参考库沉淀与 Python 校验脚本实现',
    tags: ['Agent Skills', '即梦工作流', 'Python 校验'],
    detail: {
      intro: '把高频业务经验与审美规范封装成标准可复用的 AI Agent Skills（SKILL.md + references/ + scripts/ + assets/），跨 GPT、Claude、Codex 等客户端即拿即用，稳定输出高质量结果。',
      goal: '解决“每次换对话都要重讲规则、AI 容易算错配音字数、生图风格漂移”等痛点，用工程化技能包沉淀可复制的 AI 生产力。',
      featuresLabel: '3 套自研技能',
      features: [
        '诗意撕纸照片（artifact-template-poetic-torn-photo）：真实摄影 + 手撕纸 + 炭黑版画，内置竖/斜/横 3 张 PNG 母版与多人群像保真流程',
        '猫狗参考视频再创作（pet-reference-video-remake）：专配即梦 9:16 分镜模板、三档工具降级路径与宠物带货合规红线',
        '视频退审精准改词（video-ad-rejection-fix）：对照退审截图定位违规句，配套平台合规范式库与 Python 精确字数校验脚本（count_chars.py）',
        '全套配中文目录备注与跨端迁移规范，私有仓库持续维护迭代',
      ],
      process: [
        '从真实电商视觉、即梦视频创作与抖音退审整改业务中提炼高频痛点',
        '按标准 Agent Skill 结构拆分为 SKILL.md 流程指令、参考词库、模板素材与 Python 校验脚本',
        '通过多轮真实照片与退审视频实战测试，持续迭代防翻车规则并归档复用',
      ],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/skills/ai-skills-architecture.svg', alt: '自研 AI Agent Skills 实战库 3 套技能与标准工程结构总览', caption: '技能架构 · 3 套自研 AI Agent Skills 与标准工程结构' },
        { src: '/projects/skills/poetic-torn-wind.jpg', alt: '诗意撕纸照片 Skill 实拍成品：风中的经幡，保留真实白塔经幡并融合手撕纸与炭黑版画', caption: 'Skill 01 实拍 · 《风中的经幡》风景手撕纸艺术化' },
        { src: '/projects/skills/poetic-torn-memory.jpg', alt: '诗意撕纸照片 Skill 实拍成品：金光里的纪念，多人群像严格保真并融合暖米白手撕纸', caption: 'Skill 01 实拍 · 《金光里的纪念》多人群像保真示例' },
      ],
    },
  },
  {
    number: '11',
    title: '宠物产品内容自动化',
    category: 'AIGC 视觉',
    stage: '流程实践',
    image: '/projects/product-automation.webp',
    imageAlt: '沃修堂宠物营养补充剂电商主图，展示产品、猫和狗',
    imageClass: 'project-image-product',
    description: '依据包装实拍，把宠物痛点、产品、配方、咨询售后和日常场景整理成每日可重复执行的内容流程。',
    responsibility: '资料核对、视觉策划、提示词、图片制作与流程整理',
    tags: ['每日 15 图', '内容自动化', 'AIGC 视觉'],
    detail: {
      intro: '以产品包装实拍和资料库为输入，把零散的产品信息转化为固定结构、可连续执行的宠物内容生产流程，同时保留不同产品与视觉主题的变化。',
      goal: '在保证产品名称、成分、规格和用量信息可核对的前提下，提高多产品宣传图与短视频选题的日常产出效率。',
      featuresLabel: '自动化输出',
      features: ['每天 3 组图片，每组 5 张，共 15 张', '痛点、产品、配方、咨询售后、日常状态五段结构', '同步整理每天 4 条短视频选题与文案任务', '每套保留成品、总览、底图、说明和制作脚本'],
      process: ['从包装正反面实拍核对产品名称、成分、规格和用量', '为不同产品设定可轮换的视觉主题与固定信息结构', '生成底图、后期排版、逐张复核并按日期归档复用'],
      galleryClassName: 'is-portrait',
      gallery: [
        { src: '/projects/details/product-auto-pain.webp', alt: '宠物神经营养因子片痛点观察宣传图，展示猫咪躲在窗帘后的场景', caption: '痛点观察 · 真实宠物场景与异常提醒' },
        { src: '/projects/details/product-auto-promo.webp', alt: '蒲公英薏苡仁麦冬片产品宣传图，展示产品包装和主要原料信息', caption: '产品主图 · 从包装实拍提取可核对信息' },
        { src: '/projects/details/product-auto-ingredients.webp', alt: 'Hairball Control 配方用料信息图，展示包装背标和原料保证值', caption: '配方信息 · 依据背标整理原料与保证值' },
      ],
    },
  },
  {
    number: '12',
    title: 'Rosewood Satin · 口红视觉系列',
    category: 'AIGC 商业视觉',
    stage: '系列完成',
    image: '/projects/lipstick-campaign.webp',
    imageAlt: '玫瑰木调缎光口红产品主视觉，展示酒红色口红与香槟金包装',
    imageClass: 'project-image-lipstick',
    description: '围绕玫瑰木调口红建立统一视觉，从产品主图延展到质地、妆效、包装细节和使用步骤。',
    responsibility: '视觉定位、提示词设计、画面筛选与系列编排',
    tags: ['产品主图', 'AIGC', '系列视觉'],
    detail: {
      intro: '以酒红、香槟金和暖米白建立高级温暖的美妆视觉，让同一支口红在不同页面里保持统一质感。',
      goal: '完成一套可连续展示的虚拟口红产品视觉，兼顾第一眼吸引力、质地表达和细节说明。',
      featuresLabel: '系列内容',
      features: ['产品主视觉与色号氛围', '缎光质地与膏体微距', '薄涂、叠涂妆效对比', '包装结构与使用步骤'],
      process: ['确定酒红、香槟金与暖米白的视觉方向', '围绕主图、妆效和细节拆分画面内容', '筛选成图并统一文案、构图与展示顺序'],
      galleryClassName: 'is-portrait',
      gallery: [
        { src: '/projects/details/lipstick-finish.webp', alt: '玫瑰木调口红缎光产品展示', caption: '产品氛围 · 玫瑰木调与缎光质感', className: 'detail-image-top' },
        { src: '/projects/details/lipstick-texture.webp', alt: '口红膏体纹理与色彩质地微距画面', caption: '质地特写 · 膏体纹理与色彩' },
        { src: '/projects/details/lipstick-details.webp', alt: '口红包装标志、旋出结构与包装盒细节', caption: '结构细节 · 包装与使用设计' },
      ],
    },
  },
  {
    number: '10',
    title: '短视频多账号工作台',
    category: '桌面自动化',
    stage: '投入使用',
    image: '/projects/short-video-workspace.png',
    imageAlt: '短视频综合工作台界面，左侧集中显示抖音和视频号账号，右侧提供打开、新增与重命名操作',
    imageClass: 'project-image-workspace',
    description: '为公司多平台账号搭建统一入口，集中管理 6 个抖音与 2 个视频号账号，减少重复登录和切换串号。',
    responsibility: '需求梳理、账号工作流设计、GPT / Claude 协同开发与落地使用',
    tags: ['多账号管理', 'Windows 桌面工具', 'AI Coding'],
    detail: {
      intro: '把分散在抖音和微信视频号的公司账号集中到一个桌面工作台，每个账号保留独立登录环境，从同一入口快速进入对应创作后台。',
      goal: '降低多账号内容发布时反复查找、重复登录和账号混用的成本，让运营人员更快进入正确账号的发布环境。',
      features: ['统一管理 8 个账号入口', '覆盖 6 个抖音与 2 个视频号账号', '每个账号独立保存浏览器会话与登录态', '支持打开选中、批量打开、新增与重命名'],
      process: ['梳理公司多平台账号与日常发布流程', '结合 AI 协同开发为每个账号建立互不串号的独立浏览器环境', '封装为可直接运行的 Windows 工作台并投入日常运营使用'],
      gallery: [
        { src: '/projects/short-video-workspace.png', alt: '短视频综合工作台完整界面', caption: '工作台总览 · 账号列表与快捷操作', className: 'detail-image-contain' },
      ],
    },
  },
  {
    number: '14',
    title: '宠物健康产品短视频系列',
    category: '短视频剪辑',
    stage: '成片展示',
    image: '/projects/pet-video-series-cover.jpg',
    imageAlt: '两支宠物健康产品竖屏短视频的代表画面，展示产品与宠物场景',
    imageClass: 'project-image-video-series',
    description: '围绕宠物健康产品，把仓储实拍、宠物素材、字幕、产品镜头与情景演示编排成两支约一分钟的竖屏内容。',
    responsibility: '素材筛选、节奏剪辑、字幕包装与产品内容编排',
    tags: ['竖屏短视频', '产品内容', '剪辑包装'],
    featured: true,
    detail: {
      intro: '两支面向短视频平台的宠物健康产品内容，用真实宠物行为切入，再串联产品镜头、场景说明和喂养画面，让信息在一分钟内完整表达。',
      goal: '把产品介绍转化为更容易观看的短视频节奏，通过痛点、解释、产品和使用场景的连续结构完成内容表达。',
      featuresLabel: '作品内容',
      features: ['9:16 竖屏成片，时长约 61 秒与 66 秒', '宠物行为与健康痛点作为内容开场', '仓储实拍、宠物素材和产品视觉混合编排', '字幕贯穿重点信息并配合画面节奏'],
      process: ['筛选仓储、宠物与产品相关素材', '按痛点、解释、产品、使用场景重组节奏', '统一字幕、转场与竖屏成片输出'],
      gallery: [],
      videos: [
        {
          src: '/projects/videos/pet-nutrition-0910.mp4',
          poster: '/projects/videos/pet-nutrition-0910-poster.jpg',
          title: '宠物营养产品 · 场景种草',
          caption: '01 / 约 61 秒 · 仓储实拍、宠物痛点、产品镜头与喂养场景',
        },
        {
          src: '/projects/videos/pet-hairball-0908.mp4',
          poster: '/projects/videos/pet-hairball-0908-poster.jpg',
          title: '宠物毛球问题 · 痛点科普',
          caption: '02 / 约 66 秒 · 行为切入、问题说明、产品介绍与日常喂养',
        },
      ],
    },
  },
  {
    number: '13',
    title: '乡村别墅焕新 · 空间改造',
    category: '空间设计 / AIGC',
    stage: '概念方案',
    image: '/projects/details/villa-renovation/03-exterior-left.webp',
    imageAlt: '两层乡村别墅改造后的左前方外观概念效果图',
    imageClass: 'project-image-villa',
    description: '从原有两层住宅出发，统一外立面，并延展客厅、厨房、卧室和两层平面布局的完整改造构想。',
    responsibility: '现状梳理、改造构思、空间规划、AIGC 效果图与方案编排',
    tags: ['别墅改造', '空间规划', 'AIGC 视觉'],
    detail: {
      intro: '一组从原始建筑现状延伸出来的乡村别墅改造概念方案，以外观焕新、两层布局和主要居住空间效果图串起完整表达。所有图片用于设计构想展示，不代表已经施工落地。',
      goal: '用统一的外立面语言和清晰的两层空间关系，把零散的改造想法整理成可以直观看懂、方便继续深化的视觉方案。',
      featuresLabel: '方案内容',
      features: ['原始外观与改造后立面对比', '首层与二层空间布局示意', '客厅、厨房和多类卧室效果展示', '暖白、原木与自然景观相协调的视觉方向'],
      process: ['整理原始建筑外观与需要表达的空间范围', '确定简洁外立面、深色窗框与原木室内方向', '规划两层功能关系并生成各空间概念效果', '筛选图片，按改造前、外观、平面与室内顺序编排'],
      galleryClassName: 'is-landscape',
      gallery: [
        { src: '/projects/details/villa-renovation/01-before.webp', alt: '两层乡村住宅改造前的正立面', caption: '改造前 · 原始建筑外观' },
        { src: '/projects/details/villa-renovation/02-exterior-front.webp', alt: '两层乡村别墅改造后的正立面概念效果', caption: '外观方案 · 正立面' },
        { src: '/projects/details/villa-renovation/03-exterior-left.webp', alt: '两层乡村别墅改造后的左前方概念效果', caption: '外观方案 · 左前方视角' },
        { src: '/projects/details/villa-renovation/04-exterior-aerial.webp', alt: '乡村别墅改造后的庭院与建筑鸟瞰概念效果', caption: '整体关系 · 建筑与庭院' },
        { src: '/projects/details/villa-renovation/05-ground-floor.webp', alt: '乡村别墅首层空间平面布局示意', caption: '首层规划 · 客餐厅、厨房与卧室' },
        { src: '/projects/details/villa-renovation/06-upper-floor.webp', alt: '乡村别墅二层空间平面布局示意', caption: '二层规划 · 卧室与阳台' },
        { src: '/projects/details/villa-renovation/07-living-room.webp', alt: '暖白与原木风格的别墅客厅概念效果', caption: '客厅 · 开敞、温暖的公共空间' },
        { src: '/projects/details/villa-renovation/08-kitchen.webp', alt: '原木橱柜和大窗户的别墅厨房概念效果', caption: '厨房 · 收纳、采光与操作空间' },
        { src: '/projects/details/villa-renovation/09-master-bedroom.webp', alt: '带转角窗景的别墅主卧概念效果', caption: '主卧 · 木色收纳与自然采光' },
        { src: '/projects/details/villa-renovation/10-bedroom-detail.webp', alt: '暖白原木风格的卧室正面概念效果', caption: '卧室 · 简洁安静的休息氛围' },
        { src: '/projects/details/villa-renovation/11-bedroom-study.webp', alt: '带书桌和窗景的次卧概念效果', caption: '次卧 · 休息与学习功能结合' },
        { src: '/projects/details/villa-renovation/12-twin-bedroom.webp', alt: '双床卧室概念效果', caption: '双床房 · 灵活的家庭居住空间' },
      ],
    },
  },
];

const webProjects = projects.slice(0, 5);
const miniPrograms = projects.slice(5, 8);
const videoProjects = [projects[12]];
const visualProjects = [projects[10], projects[13]];
const automationProjects = [projects[8], projects[11], projects[9]];

const webCollection: ProjectCollection = {
  title: '网页制作 · 在线体验',
  category: '作品分类',
  stage: `${webProjects.length} 个项目`,
  theme: 'web',
  description: '涵盖互动旅行地图、宠物品牌官网、3D 空间回忆照片墙与作品集网页，其中 3 个已正式上线可直接在线体验。',
  responsibility: '视觉设计、交互动效、AI 协同开发与 GitHub Pages 上线',
  tags: ['网页制作', '在线体验', 'AI Coding'],
  previewImages: [
    {
      image: webProjects[0].image,
      imageAlt: webProjects[0].imageAlt,
      imageClass: webProjects[0].imageClass,
      windowTitle: 'gdriigre.github.io/shanhai-travel',
    },
    {
      image: webProjects[2].image,
      imageAlt: webProjects[2].imageAlt,
      imageClass: webProjects[2].imageClass,
    },
    {
      image: webProjects[1].image,
      imageAlt: webProjects[1].imageAlt,
      imageClass: webProjects[1].imageClass,
    },
  ],
  items: webProjects,
};

const miniProgramCollection: ProjectCollection = {
  title: '小程序 · 产品体验',
  category: '作品分类',
  stage: `${miniPrograms.length} 个项目`,
  theme: 'product',
  description: '从家庭点菜、美甲选款到机车图鉴，整理真实需求、页面结构和完整使用体验。',
  responsibility: '产品规划、视觉设计、内容整理与 AI 协同开发',
  tags: ['微信小程序', '产品设计', '交互体验'],
  previewImages: miniPrograms.map(({ image, imageAlt, imageClass }) => ({ image, imageAlt, imageClass })),
  items: miniPrograms,
};

const videoCollection: ProjectCollection = {
  title: '视频与内容 · 剪辑作品',
  category: '作品分类',
  stage: `${videoProjects.length} 个项目`,
  theme: 'video',
  description: '围绕宠物健康产品完成素材筛选、内容编排、字幕包装和两支完整竖屏成片。',
  responsibility: '素材筛选、节奏剪辑、字幕包装与产品内容编排',
  tags: ['短视频剪辑', '内容表达', '字幕包装'],
  previewImages: videoProjects.map(({ image, imageAlt, imageClass }) => ({ image, imageAlt, imageClass })),
  items: videoProjects,
};

const visualCollection: ProjectCollection = {
  title: 'AI 视觉 · 图片与空间',
  category: '作品分类',
  stage: `${visualProjects.length} 个项目`,
  theme: 'visual',
  description: '从商业产品视觉延展到空间改造方案，用统一画面语言呈现不同类型的创意构想。',
  responsibility: '视觉定位、AIGC 制作、画面筛选与系列编排',
  tags: ['AIGC 视觉', '商业图片', '空间方案'],
  previewImages: visualProjects.map(({ image, imageAlt, imageClass }) => ({ image, imageAlt, imageClass })),
  items: visualProjects,
};

const automationCollection: ProjectCollection = {
  title: 'AI Skills 与效率工具 · 自动化实践',
  category: '作品分类',
  stage: `${automationProjects.length} 个项目`,
  theme: 'automation',
  description: '沉淀 3 套可跨端复用的 AI Agent Skills，并将内容生产与多账号运营中的重复工作做成自动化流程与桌面工具。',
  responsibility: 'Agent Skill 架构封装、流程设计、AI 协同开发与落地使用',
  tags: ['AI Agent Skills', '自动化工作流', '桌面工具'],
  previewImages: [
    {
      image: automationProjects[1].image,
      imageAlt: automationProjects[1].imageAlt,
      imageClass: automationProjects[1].imageClass,
      windowTitle: '短视频综合工作台 · Windows',
    },
    {
      image: automationProjects[0].image,
      imageAlt: automationProjects[0].imageAlt,
      imageClass: automationProjects[0].imageClass,
    },
    {
      image: '/projects/skills/poetic-torn-wind.jpg',
      imageAlt: '诗意撕纸照片 Skill 实拍成品：风中的经幡',
      imageClass: 'project-image-skills-sample',
    },
  ],
  items: automationProjects,
};

const showcaseItems: ShowcaseItem[] = [webCollection, miniProgramCollection, automationCollection, visualCollection, videoCollection];

function isProjectCollection(item: ShowcaseItem): item is ProjectCollection {
  return 'items' in item;
}

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<ProjectCollection | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const lastRailJumpRef = useRef(0);
  const modalOpen = Boolean(selectedProject || selectedCollection);
  const activeGallery = selectedProject?.detail?.gallery ?? [];

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const cards = Array.from(stack.querySelectorAll<HTMLElement>('.project-card'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    stack.classList.add('has-stack-motion');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' },
    );

    cards.forEach((card) => revealObserver.observe(card));

    let animationFrame = 0;
    const updateStackDepth = () => {
      animationFrame = 0;
      const viewportBottom = window.innerHeight + 60;
      cards.forEach((card, index) => {
        if (!card.classList.contains('is-visible') && card.getBoundingClientRect().top <= viewportBottom) {
          card.classList.add('is-visible');
        }
        const nextCard = cards[index + 1];
        if (!nextCard) {
          card.style.setProperty('--project-stack-scale', '1');
          return;
        }

        const stickyTop = Number.parseFloat(window.getComputedStyle(card).top) || 0;
        const approachDistance = Math.max(window.innerHeight * 0.64, 360);
        const nextTop = nextCard.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, 1 - (nextTop - stickyTop) / approachDistance));
        card.style.setProperty('--project-stack-scale', String(1 - progress * 0.045));
      });
    };

    const requestStackUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateStackDepth);
    };

    updateStackDepth();
    window.addEventListener('scroll', requestStackUpdate, { passive: true });
    window.addEventListener('resize', requestStackUpdate);

    return () => {
      stack.classList.remove('has-stack-motion');
      revealObserver.disconnect();
      window.removeEventListener('scroll', requestStackUpdate);
      window.removeEventListener('resize', requestStackUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeys = (event: KeyboardEvent) => {
      if (lightboxIndex !== null && activeGallery.length > 0) {
        if (event.key === 'Escape') {
          setLightboxIndex(null);
          return;
        }
        if (event.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % activeGallery.length));
          return;
        }
        if (event.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + activeGallery.length) % activeGallery.length));
          return;
        }
        return;
      }
      if (event.key !== 'Escape') return;
      if (selectedProject && selectedCollection) {
        setSelectedProject(null);
      } else {
        setSelectedProject(null);
        setSelectedCollection(null);
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [activeGallery.length, lightboxIndex, modalOpen, selectedCollection, selectedProject]);

  useEffect(() => {
    const handleOpenCollection = (event: Event) => {
      const theme = (event as CustomEvent<ProjectCollection['theme']>).detail;
      const target = showcaseItems.find(
        (item): item is ProjectCollection => isProjectCollection(item) && item.theme === theme,
      );
      if (target) {
        setLightboxIndex(null);
        setSelectedProject(null);
        setSelectedCollection(target);
      }
    };
    window.addEventListener('open-project-collection', handleOpenCollection);
    return () => window.removeEventListener('open-project-collection', handleOpenCollection);
  }, []);

  const closeAllProjects = () => {
    setLightboxIndex(null);
    setSelectedProject(null);
    setSelectedCollection(null);
  };

  const jumpPastProjects = (direction: 'up' | 'down') => {
    const target = document.getElementById(direction === 'down' ? 'ai-work' : 'projects');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const handleRailWheel = (event: ReactWheelEvent<HTMLButtonElement>) => {
    if (Math.abs(event.deltaY) < 4) return;
    event.preventDefault();

    const now = Date.now();
    if (now - lastRailJumpRef.current < 700) return;
    lastRailJumpRef.current = now;
    jumpPastProjects(event.deltaY > 0 ? 'down' : 'up');
  };

  return (
    <>
      <section className="projects-section container" id="projects" aria-labelledby="projects-title">
        <div className="projects-heading">
          <div>
            <p className="eyebrow">02 — SELECTED WORK</p>
            <h2 id="projects-title">把想法，做成能用的东西<span>。</span></h2>
          </div>
          <p>14 个真实作品按 5 个方向整理（含 3 个可直接在线体验的正式网页与 3 套自研 AI Agent Skills）。可点击下方标签直达对应分类，或向下滑动逐个翻阅完整创作过程。</p>
        </div>
        <nav className="project-quick-bar" aria-label="快速切换作品分类">
          {showcaseItems.map((item, index) => (
            <button
              key={`quick-${item.title}`}
              type="button"
              className="project-quick-pill"
              onClick={() => isProjectCollection(item) ? setSelectedCollection(item) : setSelectedProject(item)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.title}</strong>
              <small>{item.stage}</small>
            </button>
          ))}
        </nav>
        <div className="project-stage">
          <div className="project-grid" ref={stackRef}>
            {showcaseItems.map((item, index) => (
              <article
                className="project-card"
                key={item.title}
                style={{
                  '--project-stack-top': `${96 + index * 14}px`,
                  '--project-stack-top-tablet': `${82 + index * 10}px`,
                  '--project-stack-top-mobile': `${68 + index * 8}px`,
                  zIndex: index + 1,
                } as CSSProperties}
              >
                <div className={isProjectCollection(item) ? `project-media project-collection-cover is-count-${item.previewImages.length} project-collection-${item.theme}` : 'project-media'}>
                  {isProjectCollection(item) ? (
                    item.previewImages.map((image, previewIndex) => (
                      <span
                        className={`project-collection-preview${image.windowTitle ? ' is-desktop-window' : ''}`}
                        key={image.image}
                      >
                        {image.windowTitle && (
                          <span className="project-window-bar" aria-hidden="true">
                            <i /><i /><i />
                            <em>{image.windowTitle}</em>
                          </span>
                        )}
                        <img className={image.imageClass} src={image.image} alt={image.imageAlt} loading="lazy" width="700" height="900" />
                        <small>{String(previewIndex + 1).padStart(2, '0')}</small>
                      </span>
                    ))
                  ) : (
                    <img className={item.imageClass} src={item.image} alt={item.imageAlt} loading="lazy" width="1200" height="1200" />
                  )}
                  <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-body">
                  <div className="project-meta"><span>{item.category}</span><span>{item.stage}</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="project-responsibility"><span>我负责</span><strong>{item.responsibility}</strong></div>
                  <ul className="project-tags" aria-label={`${item.title}使用的方向与工具`}>
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <button
                  className="project-card-hitarea"
                  type="button"
                  aria-label={isProjectCollection(item) ? `打开${item.title}分类` : `打开${item.title}详情`}
                  aria-haspopup="dialog"
                  onClick={() => isProjectCollection(item) ? setSelectedCollection(item) : setSelectedProject(item)}
                />
                <span className="project-open-icon" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </article>
            ))}
          </div>
          <button
            className="project-scroll-rail"
            type="button"
            aria-label="跳过作品，前往 AI 视频作品展"
            onClick={() => jumpPastProjects('down')}
            onWheel={handleRailWheel}
          >
            <span>向下浏览</span>
            <i />
            <b>↓</b>
          </button>
        </div>
      </section>

      {selectedCollection && !selectedProject && (
        <dialog className="project-modal project-category-modal" open aria-modal="true" aria-labelledby="project-category-title">
          <button className="project-modal-backdrop" type="button" tabIndex={-1} onClick={closeAllProjects} aria-label={`关闭${selectedCollection.title}分类`} />
          <article className="project-modal-panel project-category-panel">
            <header className="project-modal-header">
              <div>
                <p>PROJECT CATEGORY / {selectedCollection.stage}</p>
                <h2 id="project-category-title">{selectedCollection.title}</h2>
              </div>
              <button className="project-modal-close" type="button" onClick={closeAllProjects} aria-label={`关闭${selectedCollection.title}分类`}><X size={20} /></button>
            </header>
            <div className="project-detail-intro project-category-intro">
              <p>{selectedCollection.description} 选择一个项目，继续查看完整过程与成果。</p>
              <span>共 {selectedCollection.items.length} 个项目</span>
            </div>
            {selectedCollection.items.length > 1 && (
              <div className="project-category-mobile-hint" aria-hidden="true">左右滑动查看全部 {selectedCollection.items.length} 个项目 <span>→</span></div>
            )}
            <div className={`project-category-grid is-count-${selectedCollection.items.length}`}>
              {selectedCollection.items.map((project) => (
                <button className="project-category-card" type="button" key={project.title} onClick={() => setSelectedProject(project)}>
                  <span className="project-category-image">
                    <img className={project.imageClass} src={project.image} alt={project.imageAlt} loading="lazy" width="720" height="900" />
                  </span>
                  <span className="project-category-copy">
                    <span className="project-category-meta">
                      <b>{project.number}</b>
                      <small className={project.liveUrl ? 'is-live-stage' : undefined}>{project.stage}</small>
                    </span>
                    <strong>{project.title}</strong>
                    <span>{project.description}</span>
                  </span>
                  <i aria-hidden="true"><ArrowUpRight size={18} /></i>
                </button>
              ))}
            </div>
          </article>
        </dialog>
      )}

      {selectedProject?.detail && (
        <dialog className="project-modal" open aria-modal="true" aria-labelledby="project-modal-title">
          <button className="project-modal-backdrop" type="button" tabIndex={-1} onClick={closeAllProjects} aria-label="关闭项目详情" />
          <article className="project-modal-panel">
            <header className="project-modal-header">
              <div>
                <p>{selectedProject.number} / {selectedProject.category}</p>
                <h2 id="project-modal-title">{selectedProject.title}</h2>
              </div>
              <div className="project-modal-actions">
                {selectedCollection && (
                  <button className="project-modal-back" type="button" onClick={() => setSelectedProject(null)} aria-label={`返回${selectedCollection.title}分类`}><ArrowLeft size={18} /><span>返回分类</span></button>
                )}
                <button className="project-modal-close" type="button" onClick={closeAllProjects} aria-label="关闭项目详情"><X size={20} /></button>
              </div>
            </header>

            <div className="project-detail-intro">
              <p>{selectedProject.detail.intro}</p>
              <div className="project-detail-intro-actions">
                {selectedProject.liveUrl && (
                  <a
                    className="project-live-link"
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`在新窗口在线体验${selectedProject.title}`}
                  >
                    <Globe size={15} />
                    <span>在线体验</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                <span className="project-stage-pill">{selectedProject.stage}</span>
              </div>
            </div>

            {selectedProject.detail.gallery.length > 0 && (
              <div className={`project-detail-gallery${selectedProject.detail.gallery.length === 1 ? ' is-single' : ''}${selectedProject.detail.gallery.length === 2 ? ' is-double' : ''}${selectedProject.detail.galleryClassName ? ` ${selectedProject.detail.galleryClassName}` : ''}`}>
                {selectedProject.detail.gallery.map((item, galleryIdx) => (
                  <figure key={item.src}>
                    <button
                      type="button"
                      className="project-gallery-zoom-btn"
                      onClick={() => setLightboxIndex(galleryIdx)}
                      aria-label={`放大查看：${item.caption}`}
                    >
                      <img className={item.className} src={item.src} alt={item.alt} loading="lazy" />
                      <span className="project-gallery-zoom-badge" aria-hidden="true"><ZoomIn size={15} /><span>放大</span></span>
                    </button>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            {selectedProject.detail.videos && (
              <div className="project-video-grid" aria-label={`${selectedProject.title}视频作品`}>
                {selectedProject.detail.videos.map((video) => (
                  <article className="project-video-card" key={video.src}>
                    <div className="project-video-frame">
                      <video controls playsInline preload="metadata" poster={video.poster} aria-label={`播放${video.title}`}>
                        <source src={video.src} type="video/mp4" />
                        你的浏览器暂不支持视频播放。
                      </video>
                    </div>
                    <h3>{video.title}</h3>
                    <p>{video.caption}</p>
                  </article>
                ))}
              </div>
            )}

            <div className="project-detail-columns">
              <section>
                <span className="project-detail-label">项目目标</span>
                <p>{selectedProject.detail.goal}</p>
              </section>
              <section>
                <span className="project-detail-label">{selectedProject.detail.featuresLabel ?? '核心功能'}</span>
                <ul>{selectedProject.detail.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
              </section>
              <section>
                <span className="project-detail-label">我的工作</span>
                <ol>{selectedProject.detail.process.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol>
              </section>
            </div>
          </article>
        </dialog>
      )}

      {lightboxIndex !== null && activeGallery[lightboxIndex] && (
        <dialog className="project-lightbox" open aria-modal="true" aria-label={activeGallery[lightboxIndex].caption}>
          <button className="project-lightbox-backdrop" type="button" onClick={() => setLightboxIndex(null)} aria-label="关闭大图预览" />
          <div className="project-lightbox-stage">
            <button className="project-lightbox-close" type="button" onClick={() => setLightboxIndex(null)} aria-label="关闭大图预览"><X size={22} /></button>
            {activeGallery.length > 1 && (
              <button
                className="project-lightbox-nav is-prev"
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex - 1 + activeGallery.length) % activeGallery.length)}
                aria-label="上一张图片"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            <figure className="project-lightbox-figure">
              <img src={activeGallery[lightboxIndex].src} alt={activeGallery[lightboxIndex].alt} />
              <figcaption>
                <span>{activeGallery[lightboxIndex].caption}</span>
                {activeGallery.length > 1 && <small>{lightboxIndex + 1} / {activeGallery.length}</small>}
              </figcaption>
            </figure>
            {activeGallery.length > 1 && (
              <button
                className="project-lightbox-nav is-next"
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % activeGallery.length)}
                aria-label="下一张图片"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
