import React, { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Code2, Search, Megaphone,
  Palette, LineChart, Smartphone, ShoppingBag, Globe2, Layers, Sparkles,
  CheckCircle2, Mail, Phone, Linkedin, MapPin, Send, ChevronDown, MousePointer2,
  MonitorSmartphone, Gauge, PenTool, BarChart3, Target, Rocket, MessageCircle,
  ShieldCheck, Lightbulb, TrendingUp, Play
} from 'lucide-react'

const projects = [
  {
    name: 'Personal Portfolio Website',
    type: 'Portfolio · React · UI/UX',
    url: 'https://kishanvishwakarma.vercel.app/',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    description: 'A personal digital home designed to introduce skills, showcase work and make it easy for potential clients or collaborators to connect.',
    tags: ['Responsive design', 'Personal branding', 'Project showcase']
  },
  {
    name: 'Professional Web Presence',
    type: 'Website · Front-end · Design',
    url: 'https://kishanvishwakarma.pages.dev/',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    description: 'A clean web experience focused on clear information, confident presentation and a consistent experience across screen sizes.',
    tags: ['Web experience', 'Clean layout', 'Mobile-ready']
  },
  {
    name: 'Creative Web Project',
    type: 'Web design · Deployment',
    url: 'http://kishanvishwakarma.netlify.app/',
    image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=1200&q=85',
    description: 'A deployed web project demonstrating practical front-end execution, structured content and an accessible online presence.',
    tags: ['Live deployment', 'Content structure', 'Modern interface']
  }
]

const services = [
  [Code2, 'Website Design & Development', 'Business websites, portfolio websites, landing pages and custom front-end experiences built around your goals.', ['Business & corporate websites', 'Portfolio & personal websites', 'Landing pages & campaign pages', 'React website development', 'Website redesign & maintenance']],
  [Search, 'Search Engine Optimisation', 'Make your website easier to discover with a practical SEO foundation and useful content that answers real searches.', ['Technical SEO & site audits', 'Keyword research & mapping', 'On-page & off-page SEO', 'Local SEO & Google Business Profile', 'Content optimisation']],
  [Megaphone, 'Digital Marketing & Advertising', 'Reach the right people with focused campaigns, thoughtful messaging and clear measurement.', ['Google Ads & search campaigns', 'Social media advertising', 'Campaign planning & optimisation', 'Lead generation strategy', 'Remarketing fundamentals']],
  [Palette, 'Branding & Creative Design', 'Build a recognisable identity with consistent visuals and messaging across your digital touchpoints.', ['Brand identity direction', 'Social media creatives', 'Banners & promotional graphics', 'Presentation design', 'Visual content guidelines']],
  [Smartphone, 'Social Media Management', 'Turn your social channels into useful places to educate, engage and build trust with your audience.', ['Content calendar planning', 'Post & story creatives', 'Profile optimisation', 'Community engagement plan', 'Performance review']],
  [LineChart, 'Growth & Analytics', 'Understand what is working, where visitors drop off and which improvements can make the biggest difference.', ['Google Analytics setup guidance', 'Conversion tracking plan', 'Website performance review', 'Monthly reporting structure', 'Growth recommendations']],
  [ShoppingBag, 'E-commerce Solutions', 'Create a smooth shopping experience that helps customers browse products, understand value and take action.', ['Storefront design', 'Product page structure', 'Shopping journey improvements', 'Payment-flow planning', 'E-commerce SEO basics']],
  [PenTool, 'Content & Copywriting', 'Give your business a clear voice with helpful, human content that explains what you do and why it matters.', ['Website copy & service pages', 'Blog and article writing', 'SEO content briefs', 'Email campaign copy', 'Calls to action']]
]

const process = [
  ['01', 'Understand the goal', 'We begin with your business, audience, challenges and the result you want. A clear brief keeps the work focused.'],
  ['02', 'Plan the right approach', 'The project is shaped into a practical plan: structure, priorities, content, design direction and a realistic scope.'],
  ['03', 'Design and build', 'The experience takes shape through thoughtful design, responsive development and regular review of important details.'],
  ['04', 'Test and refine', 'Pages, links, forms, mobile layouts and performance are checked. Feedback is used to improve the final experience.'],
  ['05', 'Launch and improve', 'After launch, the next steps are clear: maintain the site, understand results and keep improving what matters.']
]

const faqs = [
  ['What kind of websites can you create?', 'Business websites, personal portfolios, service websites, landing pages, campaign pages and front-end projects. The right structure depends on your audience and purpose.'],
  ['Can you help with SEO and digital marketing too?', 'Yes. Support can include SEO planning, on-page optimisation, content strategy, social media planning and paid campaign direction. The exact scope is agreed before work begins.'],
  ['Will my website work on mobile phones?', 'The website is designed responsively so the layout adapts to desktop, tablet and mobile screens. Important buttons, text and sections are checked at common screen sizes.'],
  ['Can you redesign my existing website?', 'Yes. A redesign can focus on clearer messaging, a more current visual style, better mobile usability, improved page structure and stronger calls to action.'],
  ['How do we get started?', 'Send an email with a short description of your business, what you need and any reference links. You will be able to discuss the scope and next steps before committing.']
]

function SectionHeading({ eyebrow, title, text, center = false }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [openFaq, setOpenFaq] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = [...document.querySelectorAll('main section[id]')]
      let current = 'home'
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = [['home','Home'],['about','About'],['services','Services'],['expertise','Expertise'],['work','Portfolio'],['process','Process'],['contact','Contact']]
  const closeMenu = () => setMenuOpen(false)

  const sendMail = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(data.get('subject') || 'Project enquiry')
    const body = encodeURIComponent(`Hello Kishan,\n\n${data.get('message')}\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}`)
    window.location.href = `mailto:kishanvns55@gmail.com?subject=${subject}&body=${body}`
  }

  return <div className="site-shell">
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">K<span>.</span></span>
        <span className="brand-name">KISHAN<span>VISHWAKARMA</span></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([id,label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      {/* 01 — HERO */}
      <section className="hero section-pad" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> OPEN TO CREATIVE PROJECTS & COLLABORATIONS</div>
            <p className="hero-kicker">DIGITAL STRATEGY · CREATIVE THINKING · REAL EXECUTION</p>
            <h1>Build a stronger<br/><span>digital presence.</span></h1>
            <p className="hero-intro">I'm Kishan Vishwakarma — a digital creator focused on websites, digital marketing and practical online growth. I bring design, technology and strategy together to help ideas become useful digital experiences.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">Start a project <ArrowUpRight size={17}/></a>
              <a className="btn btn-quiet" href="#work"><span className="play-icon"><Play size={13} fill="currentColor"/></span> Explore my work</a>
            </div>
            <div className="hero-proof"><div className="proof-avatars"><span>K</span><span>W</span><span>+</span></div><p><strong>Ideas into experiences</strong><br/>Thoughtful work. Clear outcomes.</p></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="visual-card main-visual-card">
              <div className="visual-card-top"><span className="window-dots"><i></i><i></i><i></i></span><span>YOUR DIGITAL PARTNER</span></div>
              <div className="visual-monogram">K<span>.</span></div>
              <div className="visual-card-bottom"><span>DESIGN</span><b>×</b><span>DEVELOP</span><b>×</b><span>GROW</span></div>
            </div>
            <div className="float-card float-top"><span className="float-icon purple"><Code2 size={18}/></span><div><b>Web experiences</b><small>Made for people</small></div></div>
            <div className="float-card float-bottom"><span className="float-icon lime"><TrendingUp size={18}/></span><div><b>Growth mindset</b><small>Built on clear goals</small></div></div>
            <div className="visual-label">INDEPENDENT DIGITAL PROFESSIONAL <ArrowDown size={13}/></div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"></div><span>01 / 13</span></div>
      </section>

      {/* 02 — INTRO */}
      <section className="intro section-pad" id="about">
        <div className="intro-left"><span className="eyebrow">02 — A LITTLE INTRODUCTION</span><h2>Good digital work<br/>starts with <em>understanding.</em></h2></div>
        <div className="intro-right"><p className="large-copy">A website is more than a collection of pages. Marketing is more than posting content. The best digital presence connects your message with the people who need it.</p><p>I enjoy working across the digital journey — from shaping an idea and creating its online home to making it easier to discover. My approach is curious, organised and focused on the details that make an experience feel clear and trustworthy.</p><a className="text-link" href="#expertise">Discover my approach <ArrowUpRight size={16}/></a></div>
      </section>

      {/* 03 — ABOUT / VALUE */}
      <section className="about section-pad" id="approach">
        <SectionHeading eyebrow="03 — WHAT I BRING" title="One connected view of your digital world." text="Different skills work better when they move in the same direction. I look at the complete experience, not just one isolated task."/>
        <div className="value-grid">
          <article className="value-card value-dark"><span className="value-number">01 / THINK</span><Lightbulb size={25}/><h3>Start with purpose</h3><p>Understand the business, the audience and the real problem before choosing tools or tactics. Good decisions begin with useful questions.</p><span className="card-foot">CLARITY BEFORE COMPLEXITY</span></article>
          <article className="value-card"><span className="value-number">02 / CREATE</span><PenTool size={25}/><h3>Make it feel right</h3><p>Bring structure, visual consistency and easy navigation together. Every page should help a visitor understand what to do next.</p><span className="card-foot">DESIGN WITH INTENTION</span></article>
          <article className="value-card"><span className="value-number">03 / IMPROVE</span><Gauge size={25}/><h3>Keep learning</h3><p>Launch is a beginning, not the finish line. Review performance, listen to feedback and make improvements based on evidence.</p><span className="card-foot">PROGRESS OVER NOISE</span></article>
        </div>
      </section>

      {/* 04 — SERVICES */}
      <section className="services section-pad" id="services">
        <SectionHeading eyebrow="04 — SERVICES" title="Everything your digital presence needs to move forward." text="A flexible set of services for individuals, growing businesses and teams that want a more useful online presence."/>
        <div className="services-grid">{services.map(([Icon,title,desc,items],i) => <article className="service-card" key={title}>
          <div className="service-top"><span className="service-icon"><Icon size={22}/></span><span className="service-index">0{i+1}</span></div>
          <h3>{title}</h3><p>{desc}</p><ul>{items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
          <a href="#contact" aria-label={`Discuss ${title}`} className="service-arrow"><ArrowUpRight size={18}/></a>
        </article>)}</div>
      </section>

      {/* 05 — EXPERTISE */}
      <section className="expertise section-pad" id="expertise">
        <div className="expertise-intro"><SectionHeading eyebrow="05 — THE BIG PICTURE" title="A connected digital skill set." text="From the first impression to the follow-up, every touchpoint has a role to play. These are the areas I bring together when shaping a project."/></div>
        <div className="expertise-list">
          {[
            ['01','Web strategy & structure','Clear page hierarchy, user journeys, calls to action and content planning.'],
            ['02','Front-end development','Responsive interfaces, React components, clean layouts and reliable implementation.'],
            ['03','Search visibility','Technical foundations, search intent, on-page SEO and useful content.'],
            ['04','Social & community','Platform planning, consistent communication and content that earns attention.'],
            ['05','Paid campaign thinking','Audience definition, landing page alignment and performance-focused campaign planning.'],
            ['06','Measurement & iteration','Analytics thinking, conversion paths, reporting and continuous improvement.']
          ].map(([n,t,d])=><div className="expertise-row" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={17}/></div>)}
        </div>
      </section>

      {/* 06 — PORTFOLIO */}
      <section className="portfolio section-pad" id="work">
        <SectionHeading eyebrow="06 — SELECTED WORK" title="A few projects from my digital journey." text="A growing collection of web experiences and experiments. Each project is an opportunity to learn, improve and make something useful."/>
        <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.name}>
          <a href={p.url} target="_blank" rel="noreferrer" className="project-image" aria-label={`Open ${p.name}`}>
            <img src={p.image} alt={`${p.name} illustrative preview`} loading="lazy"/>
            <span className="project-open"><ArrowUpRight size={20}/></span><span className="project-count">0{i+1} / 03</span>
          </a>
          <div className="project-meta"><span>{p.type}</span><span>LIVE PROJECT <span className="live-dot"></span></span></div>
          <h3>{p.name}</h3><p>{p.description}</p>
          <div className="tag-list">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
          <a className="text-link" href={p.url} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={15}/></a>
        </article>)}</div>
        <p className="portfolio-note"><Sparkles size={15}/> Project preview visuals are illustrative. Open each live link to explore the actual website.</p>
      </section>

      {/* 07 — WHY */}
      <section className="why section-pad" id="why">
        <div className="why-heading"><span className="eyebrow">07 — WHY WORK TOGETHER</span><h2>Thoughtful execution.<br/><em>Without the unnecessary noise.</em></h2><p>Digital projects can get complicated quickly. My aim is to make the process easier to understand, easier to review and more connected to the result you want.</p><a href="#contact" className="btn btn-primary">Let's discuss your idea <ArrowUpRight size={16}/></a></div>
        <div className="why-points">
          {[
            [Target,'Goal-oriented thinking','The work starts with the outcome, so decisions have a reason behind them.'],
            [MessageCircle,'Clear communication','You should know what is happening, what is needed and what comes next.'],
            [Layers,'Joined-up perspective','Design, content, development and marketing are considered as connected parts.'],
            [ShieldCheck,'Care for the details','Responsive layouts, working links, readable content and a consistent finish matter.']
          ].map(([Icon,t,d])=><div className="why-point" key={t}><span><Icon size={21}/></span><div><h3>{t}</h3><p>{d}</p></div></div>)}
        </div>
      </section>

      {/* 08 — PROCESS */}
      <section className="process section-pad" id="process">
        <SectionHeading eyebrow="08 — HOW I WORK" title="A simple process. A better working rhythm." text="A clear process gives a project direction while leaving enough room for thoughtful ideas and useful feedback."/>
        <div className="process-track">{process.map(([n,t,d])=><article className="process-step" key={n}><div className="process-number">{n}</div><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      {/* 09 — INDUSTRIES */}
      <section className="industries section-pad" id="industries">
        <div className="industry-heading"><SectionHeading eyebrow="09 — WHO I CAN SUPPORT" title="Digital support for different kinds of ambition." text="Every industry has its own audience and way of earning trust. The digital experience should reflect that."/><span className="industry-side-note">GOOD WORK BEGINS<br/>WITH A REAL CONVERSATION.</span></div>
        <div className="industry-grid">
          {[
            ['01','Startups & founders','Build a credible first presence, explain the offer and give early customers a clear next step.'],
            ['02','Local & small businesses','Help nearby customers find the business, understand its services and make contact.'],
            ['03','Consultants & professionals','Present expertise, experience and services through a polished personal brand.'],
            ['04','Creators & personal brands','Create a central home for work, content, collaborations and community.'],
            ['05','Retail & e-commerce','Make products easier to explore with clear information and a smoother shopping journey.'],
            ['06','Service-based companies','Turn complex services into clear pages that answer questions and build confidence.']
          ].map(([n,t,d])=><div className="industry-item" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={17}/></div>)}
        </div>
      </section>

      {/* 10 — CAPABILITIES */}
      <section className="capabilities section-pad" id="capabilities">
        <div className="capability-top"><SectionHeading eyebrow="10 — THE DETAILS MATTER" title="Built around the experience, not just the screen." text="A strong website should feel considered at every step — from the first load to the final click."/></div>
        <div className="capability-grid">
          {[
            [MonitorSmartphone,'Responsive by design','Layouts that adapt across mobile, tablet and desktop.'],
            [Gauge,'Performance aware','Lean front-end choices and attention to loading experience.'],
            [Search,'SEO-ready structure','Readable headings, meaningful page titles and organised content.'],
            [MousePointer2,'Clear user journeys','Useful navigation, visible actions and fewer confusing steps.'],
            [ShieldCheck,'Accessible foundations','Readable contrast, semantic structure and keyboard-friendly patterns.'],
            [Globe2,'Ready for the web','Modern deployment workflows and static hosting compatibility.']
          ].map(([Icon,t,d])=><div className="capability" key={t}><Icon size={23}/><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      {/* 11 — FAQ */}
      <section className="faq section-pad" id="faq">
        <div className="faq-intro"><SectionHeading eyebrow="11 — COMMON QUESTIONS" title="A few things you may want to know." text="If your question is not covered here, send a message and share a little context about what you have in mind."/></div>
        <div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?'expanded':''}`} key={q}>
          <button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span className="faq-number">0{i+1}</span><strong>{q}</strong><ChevronDown size={19}/></button>
          {openFaq===i&&<p>{a}</p>}
        </div>)}</div>
      </section>

      {/* 12 — CONTACT */}
      <section className="contact section-pad" id="contact">
        <div className="contact-grid">
          <div className="contact-copy"><span className="eyebrow">12 — LET'S MAKE SOMETHING USEFUL</span><h2>Have a project<br/>in <em>mind?</em></h2><p>Whether you need a new website, a stronger digital presence or a clearer marketing direction, tell me what you are working on. We can start with a simple conversation.</p>
            <div className="contact-details">
              <a href="mailto:kishanvns55@gmail.com"><span><Mail size={18}/></span><div><small>EMAIL ME</small><b>kishanvns55@gmail.com</b></div><ArrowUpRight size={16}/></a>
              <a href="tel:+916378308062"><span><Phone size={18}/></span><div><small>CALL / WHATSAPP</small><b>+91 63783 08062</b></div><ArrowUpRight size={16}/></a>
              <a href="https://www.linkedin.com/in/kishan-vishwakarma-vns/" target="_blank" rel="noreferrer"><span><Linkedin size={18}/></span><div><small>CONNECT ON LINKEDIN</small><b>Kishan Vishwakarma</b></div><ArrowUpRight size={16}/></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={sendMail}>
            <div className="form-heading"><span>PROJECT ENQUIRY</span><p>Share a few details. Your email app will open with your message ready to send.</p></div>
            <label>Your name<input name="name" placeholder="How should I address you?" required/></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label>
            <label>What do you need?<input name="subject" placeholder="Website, SEO, digital marketing..." required/></label>
            <label>Tell me a little about it<textarea name="message" rows="4" placeholder="A few lines about your business, goals and timeline..." required/></label>
            <button className="btn btn-primary form-submit" type="submit">Prepare email <Send size={16}/></button>
            <small className="form-privacy">No form data is stored on this website.</small>
          </form>
        </div>
      </section>

      {/* 13 — FOOTER */}
      <section className="footer-section" id="footer">
        <div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">K<span>.</span></span><span className="brand-name">KISHAN<span>VISHWAKARMA</span></span></a><p>Thoughtful digital work for ideas<br/>ready to move forward.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={16}/></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Kishan Vishwakarma. All rights reserved.</span><span>WEB DEVELOPMENT · DIGITAL MARKETING · CREATIVE GROWTH</span><div><a href="mailto:kishanvns55@gmail.com">EMAIL</a><a href="https://www.linkedin.com/in/kishan-vishwakarma-vns/" target="_blank" rel="noreferrer">LINKEDIN</a></div></div>
      </section>
    </main>
  </div>
}

export default App
