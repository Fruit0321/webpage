import { useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileBadge,
  FileText,
  Handshake,
  Landmark,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Wind,
  X,
  Zap,
} from 'lucide-react'
import heroImage from './assets/hero-consulting.png'
import { resolveContactEndpoint, submitContactSubmission } from './contact-api'
import {
  brandStatement,
  contact,
  coreServices,
  developmentPath,
  industrySectors,
  navItems,
  presentationResource,
  principles,
  qualification,
  resourceBranches,
  resourceLibrary,
  servicePillars,
  trainingDirections,
} from './content'

const iconMap = {
  BadgeCheck,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Compass,
  FileBadge,
  FileText,
  Handshake,
  Landmark,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
}

function IconByName({ name, ...props }) {
  const Icon = iconMap[name] || Sparkles
  return <Icon {...props} />
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`max-w-3xl ${light ? 'text-cream' : 'text-ink'}`}>
      <p className={`section-kicker ${light ? 'text-gold' : 'text-navy'}`}>{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 ${light ? 'text-mist' : 'text-slate-600'}`}>{description}</p>
      ) : null}
    </div>
  )
}

function BrandMark({ href = '#home' }) {
  return (
    <a className="flex items-center gap-3 text-ink" href={href} aria-label="贵州星炬星人力资源有限公司首页">
      <span className="grid h-9 w-9 place-items-center border border-gold bg-navy text-gold">
        <Sparkles size={17} strokeWidth={1.7} />
      </span>
      <span className="leading-tight">
        <strong className="block text-sm font-semibold tracking-wide">贵州星炬星</strong>
        <small className="block text-[10px] font-medium tracking-[0.16em] text-slate-500">HUMAN RESOURCES</small>
      </span>
    </a>
  )
}

function IndustrySection() {
  return (
    <section id="industries" className="scroll-mt-18 bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="INDUSTRY FOCUS"
            title="围绕两大产业场景，把资料转化为清晰的服务能力。"
            description="新能源电力与石化智能运维不以广告形式呈现，而是作为企业服务方向、学习方向和项目认知来组织，让访客先理解行业，再理解星炬星能提供什么。"
          />
          <a className="inline-flex w-fit items-center gap-2 border-b border-gold pb-2 text-sm font-semibold text-navy" href="#resources">
            查看资料分支 <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {industrySectors.map((sector) => (
            <article className="industry-panel" key={sector.title}>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="section-kicker text-gold">{sector.eyebrow}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-navy">{sector.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{sector.summary}</p>
                </div>
                <span className="icon-box">
                  <IconByName name={sector.icon} size={24} strokeWidth={1.5} />
                </span>
              </div>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {sector.capabilities.map((item) => (
                  <div className="mini-line" key={item}>
                    <span />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-navy/15 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-navy">资料转化方向</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{sector.sourceUse}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" className="grid-paper scroll-mt-18 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="THREE SERVICES"
          title="三项服务不堆口号，按客户真正会问的问题展开。"
          description="从就业咨询、职业规划到职业培训，页面表达的是支持路径和交付能力，不做广告化清单展示。"
        />

        <div className="mt-14 border-t border-navy/20">
          {coreServices.map((service) => (
            <article className="service-row group grid gap-5 border-b border-navy/20 py-7 lg:grid-cols-12 lg:items-center" key={service.title}>
              <div className="flex items-center gap-5 lg:col-span-2">
                <span className="font-mono text-sm text-gold">{service.index}</span>
                <IconByName className="text-navy" name={service.icon} size={24} strokeWidth={1.4} />
              </div>
              <h3 className="text-xl font-semibold text-navy lg:col-span-3">{service.title}</h3>
              <p className="max-w-xl text-sm leading-7 text-slate-600 lg:col-span-5">{service.description}</p>
              <p className="flex items-center gap-2 text-sm font-medium text-navy lg:col-span-2">
                <span className="gold-rule" />
                {service.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PathSection() {
  return (
    <section id="path" className="scroll-mt-18 bg-navy py-20 text-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          light
          eyebrow="GROWTH PATH"
          title="把产业理解、个人发展和企业服务放在同一条路径上。"
          description="宣传册与简章内容会被整理为行业认知、能力训练、证书与学历支持、长期跟踪四个层级，形成更清楚的发展路径。"
        />

        <div className="mt-14 divide-y divide-cream/20 border-y border-cream/20">
          {developmentPath.map((item) => (
            <article className="path-row grid gap-6 py-8 lg:grid-cols-12 lg:items-start" key={item.title}>
              <p className="font-mono text-sm text-gold lg:col-span-2">{item.step}</p>
              <div className="lg:col-span-4">
                <h3 className="text-2xl font-semibold leading-snug text-cream">{item.title}</h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-mist lg:col-span-4">{item.text}</p>
              <p className="border-l border-gold pl-5 text-sm leading-7 text-cream lg:col-span-2">{item.output}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {trainingDirections.map((direction) => (
            <div className="training-tile" key={direction.title}>
              <IconByName name={direction.icon} size={22} strokeWidth={1.4} />
              <h3>{direction.title}</h3>
              <p>{direction.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResourcesSection() {
  const [activeBranch, setActiveBranch] = useState(resourceBranches[0].id)
  const [localFiles, setLocalFiles] = useState([])
  const branch = resourceBranches.find((item) => item.id === activeBranch)

  function handleFiles(event) {
    setLocalFiles(Array.from(event.target.files || []))
  }

  return (
    <section id="resources" className="scroll-mt-18 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="RESOURCE CENTER"
              title="资料中心独立成支，便于后续上传、替换和管理。"
              description="宣传册、行业简章、就业演示文稿和营业执照 PDF 不混进首页信息流，而是作为可维护资料放入独立分支。后台暂不可用时，页面先提供前端替换入口与文件清单。"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="branch-tabs" role="tablist" aria-label="资料中心分支">
              {resourceBranches.map((item) => (
                <button
                  aria-selected={item.id === activeBranch}
                  className="branch-tab"
                  key={item.id}
                  onClick={() => setActiveBranch(item.id)}
                  role="tab"
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 border border-navy/20 bg-white p-6 shadow-paper sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div>
                  <p className="section-kicker text-gold">{branch.eyebrow}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-navy">{branch.title}</h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">{branch.description}</p>
                </div>
                <IconByName className="text-gold" name={branch.icon} size={30} strokeWidth={1.4} />
              </div>

              <div className="mt-8 grid gap-3">
                {branch.files.map((file) => (
                  <div className="file-row" key={file.name}>
                    <FileText size={18} strokeWidth={1.5} />
                    <div>
                      <p>{file.name}</p>
                      <span>{file.note}</span>
                    </div>
                  </div>
                ))}
              </div>

              <label className="upload-box mt-8">
                <UploadCloud size={24} strokeWidth={1.5} />
                <span>
                  <strong>本地选择资料文件</strong>
                  <small>当前为前端预览入口，可用于演示替换文件清单；正式上线时接入对象存储或后台管理。</small>
                </span>
                <input multiple onChange={handleFiles} type="file" />
              </label>

              {localFiles.length > 0 ? (
                <div className="mt-5 rounded-sm border border-gold/50 bg-gold/10 p-4">
                  <p className="text-sm font-semibold text-navy">已选择的本地文件</p>
                  <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                    {localFiles.map((file) => (
                      <li key={`${file.name}-${file.size}`}>{file.name}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="mt-6 border-y border-navy/20">
              <a className="flex items-center justify-between gap-4 border-b border-navy/20 py-4 text-sm font-semibold text-navy transition hover:text-gold" href="?page=resources">
                <span>打开资料中心</span>
                <ArrowUpRight size={16} />
              </a>
              <a className="flex items-center justify-between gap-4 border-b border-navy/20 py-4 text-sm font-semibold text-navy transition hover:text-gold" href="?page=presentation">
                <span>就业服务说明资料</span>
                <ArrowUpRight size={16} />
              </a>
              <a className="flex items-center justify-between gap-4 py-4 text-sm font-semibold text-navy transition hover:text-gold" href="?page=qualification">
                <span>企业资质查询入口</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResourceShell({ eyebrow, title, description, children }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-navy/10 bg-cream">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <BrandMark href="./" />
          <a className="inline-flex items-center gap-2 border border-navy px-4 py-2 text-sm font-medium text-navy transition hover:bg-navy hover:text-cream" href="./">
            返回首页 <ChevronRight className="rotate-180" size={15} />
          </a>
        </div>
      </header>
      <main>
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-3xl">
              <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            </div>
            {children}
          </div>
        </section>
      </main>
      <footer className="border-t border-cream/15 bg-ink py-8 text-mist">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm sm:flex-row lg:px-8">
          <p>贵州星炬星人力资源有限公司</p>
          <p>资料与服务说明</p>
        </div>
      </footer>
    </div>
  )
}

function ResourceFileRow({ item }) {
  return (
    <article className="grid gap-4 border-b border-navy/15 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg font-semibold text-navy">{item.name}</p>
          <span className="border border-navy/20 px-2 py-1 font-mono text-xs text-slate-600">{item.format}</span>
        </div>
        <p className="mt-2 text-sm font-medium text-gold">{item.category}</p>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{item.summary}</p>
      </div>
      <a className="inline-flex items-center gap-2 border border-navy px-4 py-3 text-sm font-medium text-navy transition hover:bg-navy hover:text-cream" href={item.href} rel="noreferrer" target="_blank">
        查看 {item.name} <ArrowUpRight size={16} />
      </a>
    </article>
  )
}

function ResourcesPage() {
  const [localFiles, setLocalFiles] = useState([])

  return (
    <ResourceShell
      eyebrow="RESOURCE CENTER"
      title="资料中心"
      description="将公司宣传、行业方向与培训说明分开归档。每份资料均保留独立查看入口，首页只保留清晰的服务与行业概览。"
    >
      <div className="mt-12 border-t border-navy/20">
        {resourceLibrary.map((item) => (
          <ResourceFileRow item={item} key={item.id} />
        ))}
      </div>
      <label className="upload-box mt-10 max-w-3xl">
        <UploadCloud size={24} strokeWidth={1.5} />
        <span>
          <strong>本地选择资料文件</strong>
          <small>此入口只在当前浏览器中列出待替换文件，不会上传或保存。正式替换时，请将文件放入 public/resources 并更新资料清单。</small>
        </span>
        <input multiple onChange={(event) => setLocalFiles(Array.from(event.target.files || []))} type="file" />
      </label>
      {localFiles.length > 0 ? (
        <div className="mt-5 max-w-3xl border border-gold/50 bg-gold/10 p-4">
          <p className="text-sm font-semibold text-navy">当前浏览器选择的文件</p>
          <ul className="mt-3 grid gap-2 text-sm text-slate-600">
            {localFiles.map((file) => (
              <li key={`${file.name}-${file.size}`}>{file.name}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </ResourceShell>
  )
}

function PresentationPage() {
  return (
    <ResourceShell
      eyebrow="EMPLOYMENT SERVICE"
      title="就业服务说明"
      description="该资料单独存放，用于说明服务流程、培训支持与合规办理，不构成任何就业结果承诺。"
    >
      <div className="mt-12 max-w-3xl border-y border-navy/20 py-8">
        <p className="section-kicker text-gold">{presentationResource.format}</p>
        <p className="mt-3 text-2xl font-semibold text-navy">资料文件</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">{presentationResource.summary}</p>
        <a className="mt-7 inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink" href={presentationResource.href} rel="noreferrer" target="_blank">
          下载就业演示文稿 <ArrowUpRight size={16} />
        </a>
        <p className="mt-5 text-xs leading-5 text-slate-500">当前源文件为 PPTX。收到或生成正式 PDF 后，可在资料清单中替换链接和文件格式。</p>
      </div>
    </ResourceShell>
  )
}

function QualificationPage() {
  return (
    <ResourceShell
      eyebrow="QUALIFICATION LOOKUP"
      title="企业资质查询"
      description="企业资质与服务介绍分开呈现。请通过统一社会信用代码和官方公示系统核验主体信息。"
    >
      <div className="mt-12 grid gap-8 border-y border-navy/20 py-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-semibold text-navy">统一社会信用代码</p>
          <p className="mt-3 break-all font-mono text-2xl text-gold sm:text-3xl">{qualification.creditCode}</p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600">营业执照作为可核验资料保存于网站静态目录。公开页面不以证照文件中的主体文字替代网站品牌名称。</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink" href={qualification.licenseHref} rel="noreferrer" target="_blank">
            查看营业执照 PDF <ArrowUpRight size={16} />
          </a>
          <a className="inline-flex items-center gap-2 border border-navy px-5 py-3 text-sm font-semibold text-navy transition hover:bg-navy hover:text-cream" href={qualification.verificationHref} rel="noreferrer" target="_blank">
            国家企业信用信息公示系统 <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </ResourceShell>
  )
}

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-18 bg-mist py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="ABOUT XINGJUXING"
            title="规范服务、稳定交付和区域化经验，是这家公司的核心表达。"
            description={brandStatement}
          />
          <div className="mt-10 space-y-4 border-t border-navy/20 pt-7 text-sm leading-7 text-slate-600">
            {servicePillars.map((item) => (
              <div className="flex gap-4" key={item.title}>
                <span className="mt-2 h-2 w-2 shrink-0 bg-gold" />
                <p>
                  <strong className="text-navy">{item.title}：</strong>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="border-t border-navy/25">
            {principles.map((item, index) => (
              <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-navy/25 py-7" key={item.title}>
                <span className="font-mono text-sm text-gold">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 border-l-2 border-gold pl-6">
            <p className="text-lg font-medium leading-8 text-navy">用清楚的服务边界、稳定的交付节奏，回应企业与个人发展中的长期问题。</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setIsSubmitting(true)
    setStatus(null)

    const endpoint = await resolveContactEndpoint()
    const result = await submitContactSubmission(new FormData(form), endpoint)
    setIsSubmitting(false)
    setStatus(result)

    if (result.ok) form.reset()
  }

  return (
    <section id="contact" className="scroll-mt-18 bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="START A CONVERSATION"
            title="从一次认真沟通开始，把需求理顺。"
            description="如果你需要就业咨询、职业规划或职业培训支持，可以留下咨询方向和说明，后续由公司通过正式渠道跟进。"
          />
          <div className="mt-10 space-y-5 border-t border-navy/20 pt-7">
            <div className="flex gap-4">
              <Phone className="mt-1 text-gold" size={19} strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-navy">联系电话</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{contact.phones.join(' / ')}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 text-gold" size={19} strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-navy">单位地址</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{contact.address}</p>
              </div>
            </div>
            <div className="map-placeholder" aria-label="地图占位区域">
              <MapPin size={24} strokeWidth={1.4} />
              <span>地图接入占位：正式上线可接入高德或百度地图。</span>
            </div>
          </div>
        </div>
        <form
          className="border border-navy/20 bg-white p-6 shadow-paper sm:p-8 lg:col-span-6 lg:col-start-7"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="form-label">
              您的称呼
              <input className="form-input" name="name" placeholder="请输入称呼" required />
            </label>
            <label className="form-label">
              联系方式
              <input className="form-input" name="contact" placeholder="电话或微信" required />
            </label>
            <label className="form-label sm:col-span-2">
              咨询方向
              <select className="form-input" defaultValue="" name="service" required>
                <option disabled value="">
                  请选择服务类型
                </option>
                {coreServices.map((item) => (
                  <option key={item.title}>{item.title}</option>
                ))}
              </select>
            </label>
            <label className="form-label sm:col-span-2">
              需要说明的情况
              <textarea className="form-input min-h-28 resize-y" name="message" placeholder="请简要描述你的咨询需求" required />
            </label>
            <label className="form-label sm:col-span-2">
              附加文件（可选）
              <input
                accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                className="form-input file:mr-4 file:border-0 file:bg-navy file:px-3 file:py-2 file:text-sm file:font-semibold file:text-cream hover:file:bg-ink"
                name="attachment"
                type="file"
              />
              <span className="text-xs font-normal leading-5 text-slate-500">支持 PDF、Office 文档或图片，单个文件不超过 5 MB。</span>
            </label>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs leading-5 text-slate-500">咨询信息仅用于本次沟通，提交状态会在此处显示。</p>
            <button className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60" disabled={isSubmitting} type="submit">
              {isSubmitting ? '正在发送' : '提交咨询'} <ArrowUpRight size={16} />
            </button>
          </div>
          {status ? (
            <p aria-live="polite" className={`mt-4 text-sm font-medium ${status.ok ? 'text-navy' : 'text-red-700'}`}>
              {status.ok ? '咨询已发送，公司将通过正式渠道与您联系。' : status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="hidden items-center gap-2 border border-navy px-4 py-2 text-sm font-medium text-navy transition hover:bg-navy hover:text-cream md:inline-flex" href="#contact">
            发起咨询 <ArrowUpRight size={15} />
          </a>
          <button className="grid h-10 w-10 place-items-center border border-navy/20 text-navy md:hidden" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? '关闭菜单' : '打开菜单'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen ? (
          <nav className="border-t border-navy/10 bg-cream px-5 py-5 md:hidden" aria-label="移动导航">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navItems.map((item) => (
                <a className="border-b border-navy/10 py-3 text-base font-medium text-navy" href={item.href} key={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative isolate bg-navy pt-[72px] text-cream">
          <div className="hero-photo absolute inset-0 z-0" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
          <div className="hero-content relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-end px-5 py-14 sm:py-18 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="col-span-7 max-w-3xl animate-rise">
              <p className="section-kicker text-gold">GUIZHOU XINGJUXING</p>
              <h1 className="mt-5 text-5xl font-semibold leading-[1.06] sm:text-6xl lg:text-7xl">
                连接产业方向，
                <br />
                支持长期成长。
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-mist sm:text-lg">{brandStatement}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-cream" href="#industries">
                  查看行业板块 <ArrowUpRight size={16} />
                </a>
                <a className="inline-flex items-center gap-2 px-1 py-3 text-sm font-medium text-cream transition hover:text-gold" href="?page=resources">
                  进入资料中心 <ChevronRight size={16} />
                </a>
              </div>
            </div>
            <div className="col-span-5 mt-16 grid self-end border-t border-cream/30 pt-5 sm:grid-cols-3 lg:mt-0">
              {['新能源电力', '石化智能运维', '职业发展服务'].map((item, index) => (
                <div className="border-cream/20 py-3 text-sm text-cream/90 sm:border-l sm:px-5 sm:first:border-l-0" key={item}>
                  <span className="mr-3 text-gold">0{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-navy/10 bg-cream py-7">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3 lg:px-8">
            {[
              ['两大行业', '新能源电力、石化智能运维'],
              ['三项服务', '就业咨询、职业规划、职业培训'],
              ['资料分支', '宣传册、简章、演示文稿、企业资质分区管理'],
            ].map(([title, text]) => (
              <div className="flex items-start gap-4" key={title}>
                <span className="mt-1 h-2 w-2 shrink-0 bg-gold" />
                <div>
                  <p className="text-sm font-semibold text-navy">{title}</p>
                  <p className="mt-1 text-sm text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <IndustrySection />
        <ServicesSection />
        <PathSection />
        <ResourcesSection />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className="border-t border-cream/15 bg-ink py-8 text-mist">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm sm:flex-row lg:px-8">
          <p>贵州星炬星人力资源有限公司</p>
          <p>© {new Date().getFullYear()} Xingjuxing Human Resources</p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  const page = new URLSearchParams(window.location.search).get('page')

  if (page === 'resources') return <ResourcesPage />
  if (page === 'presentation') return <PresentationPage />
  if (page === 'qualification') return <QualificationPage />

  return <HomePage />
}

export default App
