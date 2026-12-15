import { awards, certificates, diploma } from './certificates'
import CredentialGallery from './CertificateGallery'
import { useMotionPreference } from './useMotionPreference'
import { Brands, Logo } from './Brands'
import { descriptions, toolNames } from './technology'
import { lazy, Suspense, useState, useRef, useEffect } from 'react'
import { AnimatePresence, useInView } from 'motion/react'
import { GraduationCap } from 'lucide-react'
import {
  results,
  roles,
  groups,
  professional,
  personal,
  degree,
} from './portfolio'

function Metric({
  item: [goal, suffix, label],
}: {
  item: (typeof results)[number]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const reduced = useMotionPreference()
  const [count, set] = useState(0)
  const elapsed = useRef(0)
  useEffect(() => {
    if (!visible || reduced || elapsed.current >= 1000) return
    let last = performance.now(),
      frame = 0
    function update(now: number) {
      elapsed.current += Math.max(0, now - last)
      last = now
      set(
        Math.round(goal * (1 - (1 - Math.min(1, elapsed.current / 1000)) ** 3)),
      )
      if (elapsed.current < 1000) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [visible, reduced, goal])
  return (
    <div ref={ref} data-visible={visible}>
      <strong aria-hidden="true">
        {reduced ? goal : count}
        <em>{suffix}</em>
      </strong>
      <span className="sr-only">
        {goal}
        {suffix}{' '}
      </span>
      {label}
    </div>
  )
}
export function Impact() {
  return (
    <div className="metrics">
      {results.map((item) => (
        <Metric key={item[2]} item={item} />
      ))}
    </div>
  )
}
function Role({
  item: { company, title, dates, summary, highlights, tools },
}: {
  item: (typeof roles)[number]
}) {
  const ref = useRef<HTMLElement>(null)
  const active = useInView(ref, { margin: '-25% 0px -30% 0px' })
  return (
    <article ref={ref} className={active ? 'current' : ''}>
      <div className="tag">{dates}</div>
      <h3>{company}</h3>
      <h4>{title}</h4>
      <p>{summary}</p>
      <ul className="highlights">
        {highlights.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <Brands tools={tools} />
    </article>
  )
}
export function Timeline() {
  return (
    <div className="timeline">
      <i className="timeline-progress" aria-hidden="true" />
      {roles.map((role) => (
        <Role key={role.company} item={role} />
      ))}
    </div>
  )
}
const contexts = [
  'All tools',
  'Professional',
  'Personal projects',
  'Other tools',
]
export function Skills() {
  const [filter, set] = useState(0)
  const [open, expand] = useState('')
  return (
    <>
      <div className="choices">
        {contexts.map((name, i) => (
          <button key={name} aria-pressed={i === filter} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className="toolset">
        {Object.entries(groups).map(([group, tools]) => {
          const items = tools
            .map((tool) => ({
              tool,
              context: professional.includes(tool)
                ? 1
                : personal.includes(tool)
                  ? 2
                  : 3,
            }))
            .filter((item) => !filter || item.context === filter)
          return items.length ? (
            <article key={group}>
              <h3>{group}</h3>
              <div className="flex gap-2 flex-wrap">
                {items.map(({ tool, context }) => (
                  <button
                    key={tool}
                    data-context={context}
                    aria-expanded={open === tool}
                    onClick={() => expand(open === tool ? '' : tool)}
                  >
                    <Logo name={tool} />
                    {toolNames[tool] ?? tool}
                    <small className="sr-only">{contexts[context]}</small>
                  </button>
                ))}
              </div>
              {items.some((item) => item.tool === open) && (
                <p role="status" className="tool-description">
                  {descriptions[open]}
                </p>
              )}
            </article>
          ) : null
        })}
      </div>
    </>
  )
}
const Viewer = lazy(() => import('./CertificateViewer'))

export function Credentials() {
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null)
  return (
    <>
      <article className="academic">
        <div>
          <GraduationCap size={32} />
          <h3>{degree[0]}</h3>
          <p>{degree[1]}</p>
          <p>{degree[2]}</p>
          <strong>{degree[3]}</strong>
        </div>
        <button
          className="degree-preview"
          onClick={(event) => setOpener(event.currentTarget)}
        >
          <img
            src={diploma.file}
            alt=""
            loading="lazy"
            width="1423"
            height="1117"
          />
          View degree certificate
        </button>
      </article>
      <Suspense fallback={null}>
        <AnimatePresence>
          {opener && (
            <Viewer
              kind="diploma"
              items={[diploma]}
              initial={0}
              close={() => setOpener(null)}
              opener={opener}
            />
          )}
        </AnimatePresence>
      </Suspense>
      <CredentialGallery
        id="awards"
        title="Awards & Recognition"
        items={awards}
      />
      <CredentialGallery
        id="certifications"
        title="Certifications"
        items={certificates}
      />
    </>
  )
}
