export const brandStatement =
  '贵州星炬星人力资源有限公司以规范服务、稳定交付和区域化经验，支持企业在就业咨询服务、职业规划服务、学历提升服务和职业培训中的长期发展。'

export const contact = {
  address: '贵州省遵义市播州区龙坑街道龙腾新苑B区5幢1-5号门面',
  phones: ['15284615699', '15086339188'],
}

const resourceUrl = (fileName) => `${import.meta.env.BASE_URL}resources/${fileName}`

export const resourceLibrary = [
  {
    id: 'brochure',
    category: '企业宣传',
    name: '公司宣传册',
    format: 'PDF',
    href: resourceUrl('company-brochure.pdf'),
    summary: '两大行业板块、培训方向、职业规划与学历提升服务的概览资料。',
  },
  {
    id: 'petrochemical',
    category: '石化智能运维',
    name: '石化智能运维方向说明',
    format: 'DOCX',
    href: resourceUrl('petrochemical-intelligent-operations.docx'),
    summary: '覆盖化工安全、设备巡检、仪表电气、数字化运维和现场协作等学习主题。',
  },
  {
    id: 'photovoltaic',
    category: '新能源电力',
    name: '光伏方向说明',
    format: 'DOC',
    href: resourceUrl('photovoltaic-guide.doc'),
    summary: '聚焦光伏系统基础、现场安全、运行维护、记录管理与异常处置意识。',
  },
  {
    id: 'wind',
    category: '新能源电力',
    name: '风电运维方向说明',
    format: 'DOCX',
    href: resourceUrl('wind-power-guide.docx'),
    summary: '整理风机系统、场站运维、设备调试、巡检管理与安全规范等内容。',
  },
  {
    id: 'storage',
    category: '新能源电力',
    name: '储能方向说明',
    format: 'DOCX',
    href: resourceUrl('energy-storage-guide.docx'),
    summary: '涉及储能系统、电气原理、通信与网络、日常巡检和故障排查基础。',
  },
  {
    id: 'grid',
    category: '新能源电力',
    name: '智能电网方向说明',
    format: 'DOCX',
    href: resourceUrl('smart-grid-guide.docx'),
    summary: '涵盖信息采集、通信技术、现场测绘、系统维护与数据分析方向。',
  },
]

export const presentationResource = {
  name: '就业服务说明',
  format: 'PPTX',
  href: resourceUrl('employment-service-presentation.pptx'),
  summary: '服务流程与合规说明资料。当前源文件为 PPTX，收到正式 PDF 后可直接替换同一入口。',
}

export const qualification = {
  licenseHref: resourceUrl('business-license.pdf'),
  creditCode: '91520321MAKAP4KA9X',
  verificationHref: 'https://www.gsxt.gov.cn/index.html',
}

export const navItems = [
  { label: '首页', href: '#home' },
  { label: '行业板块', href: '#industries' },
  { label: '服务体系', href: '#services' },
  { label: '发展路径', href: '#path' },
  { label: '资料中心', href: '?page=resources' },
  { label: '关于我们', href: '#about' },
  { label: '联系咨询', href: '#contact' },
]

export const industrySectors = [
  {
    eyebrow: 'NEW ENERGY POWER',
    title: '新能源电力',
    icon: 'Zap',
    summary:
      '围绕光伏、风电、储能、智能电网等方向，将资料中的产业知识整理为可理解的行业介绍、能力要求和学习路径。',
    capabilities: ['光伏与风电基础认知', '储能与智能电网方向说明', '安全规范与现场意识', '产业发展趋势解读'],
    sourceUse: '光伏、风电、储能、智能电网简章转化为行业入口页内容，不直接呈现广告式条目。',
  },
  {
    eyebrow: 'PETROCHEMICAL O&M',
    title: '石化智能运维',
    icon: 'ShieldCheck',
    summary:
      '面向石化场景中的智能巡检、设备运维、过程安全和数字化管理，将简章内容转化为服务能力与培训方向。',
    capabilities: ['智能运维场景理解', '设备与安全管理意识', '数字化工具基础', '项目现场协作能力'],
    sourceUse: '石化智能运维简章转化为专业方向介绍、培训模块和服务价值说明。',
  },
]

export const coreServices = [
  {
    icon: 'Compass',
    index: '01',
    title: '就业咨询服务支持',
    description: '围绕产业方向、个人基础和发展意愿，提供信息梳理、路径建议和咨询支持。',
    detail: '先理清方向',
  },
  {
    icon: 'BriefcaseBusiness',
    index: '02',
    title: '职业规划服务',
    description: '结合新能源电力、石化智能运维等产业场景，帮助用户理解能力成长、证书学习和长期发展节奏。',
    detail: '把路画清楚',
  },
  {
    icon: 'GraduationCap',
    index: '03',
    title: '学历提升服务',
    description: '提供学历提升咨询、资料说明和流程支持，让长期职业发展有更稳定的基础条件。',
    detail: '补齐基础条件',
  },
  {
    icon: 'BookOpenCheck',
    index: '04',
    title: '职业培训服务',
    description: '将宣传册和行业简章内容整理为训练方向，强调安全意识、行业认知、基础技能和现场协作。',
    detail: '训练落到场景',
  },
]

export const developmentPath = [
  {
    step: 'STEP 01',
    title: '行业认知',
    text: '把新能源电力与石化智能运维拆成可理解的产业方向、应用场景和基础知识。',
    output: '知道要进入什么领域。',
  },
  {
    step: 'STEP 02',
    title: '能力盘点',
    text: '结合个人基础、学习经历和目标方向，梳理适合补足的知识、证书或学历条件。',
    output: '知道自己差什么。',
  },
  {
    step: 'STEP 03',
    title: '学习与培训',
    text: '围绕安全规范、专业基础、数字化工具和现场协作能力，形成可执行的学习节奏。',
    output: '知道下一步怎么学。',
  },
  {
    step: 'STEP 04',
    title: '长期跟进',
    text: '持续提供咨询、规划、学历和培训支持，让服务从一次沟通延伸到长期发展。',
    output: '让成长有连续性。',
  },
]

export const trainingDirections = [
  {
    title: '光伏方向',
    icon: 'Zap',
    text: '理解组件、场站、发电逻辑和基础安全要求。',
  },
  {
    title: '风电方向',
    icon: 'Wind',
    text: '理解风机、场站运维、现场规范和产业趋势。',
  },
  {
    title: '储能方向',
    icon: 'Landmark',
    text: '理解储能系统、电力调度和安全管理基础。',
  },
  {
    title: '智能电网',
    icon: 'Building2',
    text: '理解电网数字化、智能巡检和数据化管理方向。',
  },
]

export const resourceBranches = [
  {
    id: 'brochures',
    label: '宣传册与行业简章',
    eyebrow: 'BROCHURES',
    title: '公司宣传册与产业方向资料',
    icon: 'FileText',
    description: '用于承载公司宣传册、石化智能运维简章、光伏、风电、储能、智能电网等资料。',
    files: [
      { name: '公司宣传册', note: '转化为品牌介绍、服务理念和公司能力说明。' },
      { name: '石化智能运维简章', note: '转化为行业方向、培训模块和智能运维能力。' },
      { name: '光伏 / 风电 / 储能 / 智能电网简章', note: '转化为新能源电力板块内容与发展路径。' },
    ],
  },
  {
    id: 'presentation',
    label: '就业演示文稿',
    eyebrow: 'PRESENTATION',
    title: '就业演示文稿独立分支',
    icon: 'BookOpenCheck',
    description: '用于单独放置就业演示文稿，后续可做成在线浏览、下载或嵌入式预览。',
    files: [
      { name: '就业演示文稿 A', note: '保留为资料中心单独入口，不混入首页内容流。' },
      { name: '就业演示文稿 B', note: '后续可替换为正式 PPT/PDF 文件并生成预览。' },
    ],
  },
  {
    id: 'qualification',
    label: '企业资质',
    eyebrow: 'QUALIFICATION',
    title: '营业执照 PDF 与企业资质',
    icon: 'FileBadge',
    description: '用于展示营业执照 PDF、企业资质与可信凭证，和服务介绍分开管理。',
    files: [
      { name: '营业执照 PDF', note: '正式资料上传后可提供查看或下载入口。' },
      { name: '企业资质说明', note: '用于补充合法经营、服务规范和企业可信度。' },
    ],
  },
]

export const servicePillars = [
  {
    title: '规范服务',
    text: '把咨询、规划、学历与培训支持拆解成清楚步骤，减少信息混乱。',
  },
  {
    title: '稳定交付',
    text: '围绕资料整理、沟通跟进和服务反馈建立持续协作节奏。',
  },
  {
    title: '区域化经验',
    text: '扎根遵义，理解本地产业、企业需求和个人发展中的实际问题。',
  },
]

export const principles = [
  { title: '信息先理顺', text: '先把行业、服务、资料和联系入口分层，避免把所有内容挤在首页。' },
  { title: '内容去广告化', text: '行业简章转为知识和路径表达，不做待遇清单、条件清单式展示。' },
  { title: '资料可维护', text: '资料中心预留上传与替换入口，未来能接入后台或对象存储。' },
]
