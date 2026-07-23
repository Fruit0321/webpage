import { useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Handshake,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import heroImage from './assets/hero-consulting.png'

const navItems = [
  { label: '首页', href: '#home' },
  { label: '服务', href: '#services' },
  { label: '案例', href: '#cases' },
  { label: '关于我们', href: '#about' },
  { label: '联系', href: '#contact' },
]

const services = [
  {
    icon: Compass,
    index: '01',
    title: '人力资源咨询',
    description: '围绕组织用工、制度规范与人才发展，建立贴合企业实际的服务方案。',
    detail: '从需求梳理开始，让每一步更清晰。',
  },
  {
    icon: BriefcaseBusiness,
    index: '02',
    title: '劳务派遣服务',
    description: '以规范的服务流程承接灵活用工场景，帮助企业专注主营业务。',
    detail: '流程可见，协作稳定，响应及时。',
  },
  {
    icon: Building2,
    index: '03',
    title: '就业服务支持',
    description: '连接区域产业与服务资源，为企业项目运营提供持续的人力支持。',
    detail: '理解本地，也理解项目现场。',
  },
  {
    icon: ClipboardCheck,
    index: '04',
    title: '职业培训服务',
    description: '以实际能力和项目节奏为基础，协助团队建立更稳健的成长路径。',
    detail: '把服务落在实际工作里。',
  },
]

const cases = [
  {
    label: '制造业项目',
    title: '从需求梳理到现场协作的服务闭环',
    text: '以阶段目标为线索，协同完成用工方案、人员服务与日常反馈机制的搭建。',
    result: '服务逻辑更清晰，项目衔接更顺畅',
  },
  {
    label: '园区服务场景',
    title: '让多方协作回到同一张服务清单',
    text: '围绕园区企业的实际节奏，整合服务节点和沟通窗口，减少信息断层。',
    result: '响应更及时，服务体验更稳定',
  },
  {
    label: '成长型企业',
    title: '与企业一起校准组织发展的节奏',
    text: '从制度建议到培训支持，以轻量、可执行的方式陪伴企业进入下一个阶段。',
    result: '让团队增长更有秩序感',
  },
]

const principles = [
  ['专业判断', '先理解业务，再提出服务建议。'],
  ['规范流程', '把复杂事项拆解为可追踪的节点。'],
  ['长期陪伴', '服务不止于交付，也在持续协作中生长。'],
]

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`max-w-2xl ${light ? 'text-cream' : 'text-ink'}`}>
      <p className={`section-kicker ${light ? 'text-gold' : 'text-navy'}`}>{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description ? <p className={`mt-5 text-base leading-8 ${light ? 'text-mist' : 'text-slate-600'}`}>{description}</p> : null}
    </div>
  )
}

function BrandMark() {
  return (
    <a className="flex items-center gap-3 text-ink" href="#home" aria-label="贵州星炬星人力资源有限公司 首页">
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>{item.label}</a>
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
                <a className="border-b border-navy/10 py-3 text-base font-medium text-navy" href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative isolate bg-navy pt-[72px] text-cream">
          <div className="hero-photo absolute inset-0 z-0" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
          <div className="hero-content relative z-10 mx-auto grid min-h-[720px] max-w-7xl items-end px-5 py-14 sm:py-18 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="col-span-6 max-w-xl animate-rise">
              <p className="section-kicker text-gold">GU I ZH O U · SERVICE PARTNER</p>
              <h1 className="mt-5 text-5xl font-semibold leading-[1.06] sm:text-6xl lg:text-7xl">
                让组织前行，<br />
                让人与事相互成就。
              </h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-mist sm:text-lg">
                贵州星炬星人力资源有限公司，以专业服务陪伴企业处理每一个需要被认真对待的用工与成长议题。
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-cream" href="#contact">
                  发起咨询 <ArrowUpRight size={16} />
                </a>
                <a className="inline-flex items-center gap-2 px-1 py-3 text-sm font-medium text-cream transition hover:text-gold" href="#services">
                  了解服务 <ChevronRight size={16} />
                </a>
              </div>
            </div>
            <div className="col-span-6 mt-16 grid self-end border-t border-cream/30 pt-5 sm:grid-cols-3 lg:mt-0">
              {['咨询与规划', '项目与现场', '长期服务支持'].map((item, index) => (
                <div className="border-cream/20 py-3 text-sm text-cream/90 sm:border-l sm:px-5 sm:first:border-l-0" key={item}>
                  <span className="mr-3 text-gold">0{index + 1}</span>{item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-navy/10 bg-cream py-7">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3 lg:px-8">
            {[
              ['区域理解', '扎根贵州，理解产业与服务现场'],
              ['规范服务', '清晰节点，稳定协作'],
              ['长期同行', '从一次咨询走向持续支持'],
            ].map(([title, text]) => (
              <div className="flex items-start gap-4" key={title}>
                <span className="mt-1 h-2 w-2 shrink-0 bg-gold" />
                <div><p className="text-sm font-semibold text-navy">{title}</p><p className="mt-1 text-sm text-slate-600">{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="grid-paper scroll-mt-18 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <SectionHeading eyebrow="WHAT WE DO" title="把专业服务，做成企业日常可以依靠的部分。" description="不把服务做成难以理解的术语，而是让企业在每一个具体场景里，都知道下一步该如何推进。" />
              <a className="inline-flex w-fit items-center gap-2 border-b border-gold pb-2 text-sm font-semibold text-navy" href="#contact">从实际需求开始沟通 <ArrowUpRight size={15} /></a>
            </div>
            <div className="mt-14 border-t border-navy/20">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-row group grid gap-5 border-b border-navy/20 py-7 lg:grid-cols-12 lg:items-center" key={service.title}>
                    <div className="flex items-center gap-5 lg:col-span-2"><span className="font-mono text-sm text-gold">{service.index}</span><Icon className="text-navy" size={24} strokeWidth={1.4} /></div>
                    <h3 className="text-xl font-semibold text-navy lg:col-span-3">{service.title}</h3>
                    <p className="max-w-lg text-sm leading-7 text-slate-600 lg:col-span-5">{service.description}</p>
                    <p className="flex items-center gap-2 text-sm font-medium text-navy lg:col-span-2"><span className="gold-rule" />{service.detail}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="cases" className="scroll-mt-18 bg-navy py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading light eyebrow="SERVICE IN PRACTICE" title="服务被看见，不在口号里。" description="以下为典型服务场景的表达，用真实业务逻辑呈现我们如何进入企业的日常。" />
            <div className="mt-14 divide-y divide-cream/20 border-t border-cream/20">
              {cases.map((item, index) => (
                <article className="case-row grid gap-6 py-8 lg:grid-cols-12 lg:items-start" key={item.label}>
                  <div className="lg:col-span-2"><p className="font-mono text-sm text-gold">0{index + 1}</p><p className="mt-2 text-sm text-mist">{item.label}</p></div>
                  <div className="lg:col-span-5"><h3 className="text-2xl font-semibold leading-snug text-cream">{item.title}</h3><p className="mt-4 max-w-md text-sm leading-7 text-mist">{item.text}</p></div>
                  <div className="border-l border-gold pl-5 lg:col-span-4 lg:mt-2"><p className="text-xs font-semibold tracking-[0.14em] text-gold">服务结果</p><p className="mt-3 text-base leading-7 text-cream">{item.result}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-18 bg-mist py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="ABOUT XINGJUXING" title="服务的深度，来自于对具体问题的耐心。" description="我们相信，真正可靠的人力资源服务不是替企业增加一层流程，而是帮助复杂协作回到清晰、稳妥和可持续的状态。" />
              <div className="mt-10 flex items-center gap-3 text-sm font-medium text-navy"><MapPin size={18} strokeWidth={1.5} />贵州 · 面向区域企业的长期服务伙伴</div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="border-t border-navy/25">
                {principles.map(([title, text], index) => (
                  <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-navy/25 py-7" key={title}>
                    <span className="font-mono text-sm text-gold">0{index + 1}</span>
                    <div><h3 className="text-lg font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></div>
                  </div>
                ))}
              </div>
              <div className="mt-10 border-l-2 border-gold pl-6"><p className="text-lg font-medium leading-8 text-navy">“用一份稳定的专业，回应企业每一次认真的托付。”</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-18 bg-cream py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="START A CONVERSATION" title="从一次认真沟通开始。" description="告诉我们您的企业服务场景，我们会以清晰、务实的方式回应。" />
              <div className="mt-10 space-y-5 border-t border-navy/20 pt-7">
                <div className="flex gap-4"><Phone className="mt-1 text-gold" size={19} strokeWidth={1.5} /><div><p className="text-sm font-semibold text-navy">咨询电话</p><p className="mt-1 text-sm leading-6 text-slate-600">请在上线前填写公司官方电话</p></div></div>
                <div className="flex gap-4"><MapPin className="mt-1 text-gold" size={19} strokeWidth={1.5} /><div><p className="text-sm font-semibold text-navy">服务地址</p><p className="mt-1 text-sm leading-6 text-slate-600">贵州省内，详细地址可按实际信息补充</p></div></div>
                <div className="flex gap-4"><ShieldCheck className="mt-1 text-gold" size={19} strokeWidth={1.5} /><div><p className="text-sm font-semibold text-navy">服务承诺</p><p className="mt-1 text-sm leading-6 text-slate-600">尊重每一次沟通，也认真对待每一份信任。</p></div></div>
              </div>
            </div>
            <form className="border border-navy/20 bg-white p-6 shadow-paper sm:p-8 lg:col-span-6 lg:col-start-7" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="form-label">您的称呼<input required name="name" className="form-input" placeholder="请输入称呼" /></label>
                <label className="form-label">联系方式<input required name="contact" className="form-input" placeholder="电话或微信" /></label>
                <label className="form-label sm:col-span-2">企业名称<input name="company" className="form-input" placeholder="请输入企业名称" /></label>
                <label className="form-label sm:col-span-2">想咨询的服务<textarea required name="message" className="form-input min-h-28 resize-y" placeholder="请简要描述您的服务需求" /></label>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs leading-5 text-slate-500">提交后请由公司工作人员通过正式渠道跟进。</p>
                <button className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink" type="submit">提交咨询 <ArrowUpRight size={16} /></button>
              </div>
              {submitted ? <p className="mt-4 text-sm font-medium text-navy">已记录您的咨询意向，正式上线后可接入企业邮件或客户系统。</p> : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/15 bg-ink py-8 text-mist">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm sm:flex-row lg:px-8"><p>贵州星炬星人力资源有限公司</p><p>© {new Date().getFullYear()} Xingjuxing Human Resources</p></div>
      </footer>
    </div>
  )
}

export default App
