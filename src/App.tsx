import Factory from './Factory'
import Specialties from './Specialties'
import { featuredCertification } from './certificates'
import AstralBackground from './AstralBackground'
import { useMotionPreference } from './useMotionPreference'
import { Brands, Marquee } from './Brands'
import Focus from './Focus'
import { useStory } from './useStory'
import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  ClipboardCheck,
  Download,
  Mail,
  Menu,
  Pause,
  Play,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { motion, MotionConfig } from 'motion/react'
import { about, profile, sections } from './portfolio'

import { Impact, Timeline, Skills, Credentials } from './Career'

const socials = ['LinkedIn', 'GitHub'] as const
const year = new Date().getFullYear()
const links = [{ id: 'home', label: 'Home' }, ...sections]
const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('')

function Brand() {
  return (
    <a className="brand" href="#home" aria-label={profile.name + ' home'}>
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 0Q17 15 32 16Q17 17 16 32Q15 17 0 16Q15 15 16 0Z"
        />
        <path stroke="currentColor" d="M6 6L26 26M6 26L26 6" />
      </svg>
      {initials}
    </a>
  )
}

function Header() {
  const [light, setLight] = useState(
    document.documentElement.dataset.theme === 'light',
  )
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    function update() {
      const atEnd =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const current = links.filter(
        (link) =>
          (document.getElementById(link.id)?.getBoundingClientRect().top ??
            Infinity) <= 120,
      )
      setActive(atEnd ? 'contact' : (current.at(-1)?.id ?? 'home'))
    }
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  function toggleTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try {
      localStorage.setItem('grc-appearance', theme)
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (
    <>
      <a className="skip" href="#about">
        Skip to About
      </a>
      <header
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        <div className="nav-shell">
          <div onClick={() => setOpen(false)}>
            <Brand />
          </div>
          <nav id="navigation" className={open ? 'open' : ''}>
            {sections.slice(0, -1).map(({ id, label }) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {active === id && (
                  <motion.span
                    className="nav-current"
                    layoutId="active"
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                  />
                )}
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-end">
            <div className="profile-links">
              {socials.map(
                (name) =>
                  profile[name] && (
                    <a
                      key={name}
                      href={profile[name]}
                      aria-label={name}
                      title={name}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                    >
                      <img
                        src={'/brands/' + name.toLowerCase() + '.svg'}
                        alt=""
                        width="20"
                        height="20"
                      />
                    </a>
                  ),
              )}
              {profile.email && (
                <a
                  href={'mailto:' + profile.email}
                  aria-label="Email Gowri Rohith Chirra"
                  title={profile.email}
                  onClick={() => setOpen(false)}
                >
                  <Mail size={20} strokeWidth={1.8} />
                </a>
              )}
            </div>
            <button
              aria-label={`Switch to ${light ? 'dark' : 'light'} mode`}
              onClick={toggleTheme}
            >
              {light ? <Moon size={21} /> : <Sun size={21} />}
            </button>
            <a
              className="button small"
              href="#contact"
              aria-current={active === 'contact' ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              Contact <ArrowUpRight size={17} />
            </a>
            <button
              className="menu-toggle"
              aria-controls="navigation"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

function Hero() {
  const reduced = useMotionPreference()
  const [paused, setPaused] = useState(false)
  const [notice, setNotice] = useState(false)
  const words = profile.name.split(' ')
  const resume = (
    <>
      <Download size={18} />
      Download Resume
    </>
  )
  return (
    <section id="home" data-paused={paused}>
      <AstralBackground paused={paused} orbital />
      <div className="hero wrap">
        <motion.div className="copy">
          <div className="eyebrow">Hello, I’m</div>
          <h1>
            {words.slice(0, -1).join(' ')}
            <br />
            {words.at(-1)}
          </h1>
          <Specialties paused={paused} />
          <p className="lead">{profile.bio}</p>
          <a className="featured-certification" href="#certifications">
            <BadgeCheck size={20} aria-hidden="true" />
            <span>{featuredCertification.title}</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <div className="actions">
            <a href="#projects" className="button primary">
              View Projects <ArrowRight size={19} />
            </a>
            {profile.resumeUrl ? (
              <a
                download="Gowri-Rohith-Chirra-Resume.pdf"
                href={profile.resumeUrl}
                className="button"
              >
                {resume}
              </a>
            ) : (
              <button
                className="button"
                onClick={() => setNotice(!notice)}
                aria-expanded={notice}
              >
                {resume}
              </button>
            )}
            {notice && (
              <p role="status" className="absolute top-full pt-3 text-sm">
                Resume isn’t available for download yet.
              </p>
            )}
          </div>
        </motion.div>
        <div className="orbit-anchor" aria-hidden="true" />
        <div className="hero-foot">
          <a href="#about">
            <ArrowDown size={16} />
            Scroll to explore
          </a>
          <i aria-hidden="true" />
          {!reduced && (
            <button type="button" onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={13} /> : <Pause size={13} />}{' '}
              {paused ? 'Play motion' : 'Pause motion'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function App() {
  useStory()
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <section className="detail" id="about">
          <div className="wrap story">
            <div>
              <h2>About</h2>
              <p className="intro">{about.summary}</p>
            </div>
            <div className="essay">
              <p>{about.story}</p>
              <h3>How I Work</h3>
              <p>{about.approach}</p>
            </div>
          </div>
        </section>
        <section className="detail" id="impact">
          <div className="wrap">
            <h2>Business results</h2>
            <Impact />
          </div>
        </section>
        <section className="detail" id="projects">
          <div className="wrap">
            <h2>Selected projects</h2>
            <div className="work-links" role="group" aria-label="Jump to a project">
              <a href="#production">01 &nbsp; Production costs</a>
              <a href="#inventory">02 &nbsp; Inventory</a>
              <a href="#quality">03 &nbsp; Quality management</a>
            </div>
            <Factory />
            <div className="focus-grid">
              <article id="inventory">
                <Boxes size={32} aria-hidden="true" />
                <h3>Floor stock inventory</h3>
                <p>
                  I built a Power Apps interface for teams to check parts in
                  and out. The system validates quantities, prevents duplicate
                  entries and matches part numbers to descriptions before
                  updating stock balances in SharePoint Online. I used Power
                  Automate to send email notifications about stock movements.
                </p>
                <p>
                  My Power BI dashboard shows usage by part and category.
                  DAX measures classify usage as high, medium or low and
                  highlight parts that fall below their stock thresholds.
                </p>
                <p className="project-result">
                  60% fewer manual inventory updates and 35% fewer data entry errors.
                </p>
                <Brands
                  tools={['Power Apps', 'SharePoint', 'Power Automate', 'Power BI', 'SQL', 'DAX']}
                />
                <div className="project-previews">
                  {[
                    ['dashboard', 'Power BI inventory dashboard'],
                    ['tracker', 'Power Apps floor stock tracker'],
                  ].map(([file, label]) => (
                    <a key={file} href={`/projects/${file}.png`} target="_blank" rel="noopener noreferrer">
                      <img src={`/projects/${file}-1080.webp`} srcSet={`/projects/${file}-540.webp 540w, /projects/${file}-1080.webp 1080w`} sizes="(max-width: 960px) 90vw, 42vw" loading="lazy" decoding="async" alt={label} width="1774" height="887" />
                      <span>{label} · Sample data · Full size <ArrowUpRight size={16} aria-hidden="true" /></span>
                      <p>{file === "dashboard" ? "Inspect usage by part and category, then check which items are below their stock thresholds." : "Follow a stock movement from part selection through quantity entry and balance updates."}</p>
                    </a>
                  ))}
                </div>
              </article>
              <article id="quality">
                <ClipboardCheck size={32} aria-hidden="true" />
                <h3>Quality &amp; corrective actions</h3>
                <p>
                  I built a Power Apps Code App for manufacturing sites worldwide
                  to report quality events and track corrective and preventive actions
                  (CAPA). Reviewers assess safety and quality risks, decide
                  whether to escalate and follow 3D or 8D workflows.
                </p>
                <p>
                  SharePoint keeps each event’s evidence, actions and history
                  together. Role-based dashboards show progress, while Power
                  Automate sends due-date reminders and escalation emails.
                </p>
                <Brands
                  tools={['Power Apps', 'React', 'TypeScript', 'SharePoint', 'Power Automate']}
                />
                <div className="project-previews capa-preview">
                    <iframe
                      src="/projects/capa.html?preview"
                      title="CAPA workspace preview"
                      loading="lazy"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  <a href="/projects/capa.html" target="_blank" rel="noopener noreferrer">
                    <span>Explore the CAPA workspace · Sample data <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="detail" id="experience">
          <div className="wrap career">
            <h2>Experience</h2>
            <Timeline />
          </div>
        </section>
        <section className="detail" id="expertise">
          <div className="wrap">
            <h2>Expertise</h2>
            <Focus />
          </div>
        </section>
        <Marquee />
        <section className="detail" id="skills">
          <div className="wrap">
            <h2>Technical Skills</h2>
            <Skills />
          </div>
        </section>
        <section className="detail" id="education">
          <div className="wrap">
            <h2>Education</h2>
            <Credentials />
          </div>
        </section>
        <section className="detail" id="contact">
          <AstralBackground />
          <div className="wrap">
            <h2>
              Let’s connect
              <span>.</span>
            </h2>
            <p className="invitation">
              I’m open to data analytics, business intelligence and Power Platform roles across the United States.
            </p>
            <div className="flex gap-6 flex-wrap">
              <a href={profile.resumeUrl} download>Download résumé ↓</a>
              {socials.map((name) =>
                profile[name] ? (
                  <a key={name} href={profile[name]}>
                    {name} ↗
                  </a>
                ) : (
                  <span key={name}>{name} · Coming soon</span>
                ),
              )}

              {profile.email && (
                <a href={'mailto:' + profile.email}>{profile.email}</a>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5 py-9">
        <Brand />
        <small>
          © {year} {profile.name} · {profile.tagline}
        </small>
        <a href="#awards">Awards</a>
        <a href="#certifications">Certifications</a>
        <a href="#home" className="flex items-center gap-2 text-sm">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </MotionConfig>
  )
}
export default App
