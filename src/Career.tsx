import { useMotionPreference } from './useMotionPreference'
import { Brands, Logo } from './Brands'
import { descriptions, toolNames } from './technology'
import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'motion/react'
import { Award, GraduationCap, BadgeCheck } from 'lucide-react'
import {
  results,
  roles,
  groups,
  professional,
  personal,
  degree,
  awards,
  certificates,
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
export function Credentials() {
  return (
    <>
      <article className="academic">
        <GraduationCap size={32} />
        <div>
          <h3>{degree[0]}</h3>
          <p>{degree[1]}</p>
          <p>{degree[2]}</p>
        </div>
        <strong>{degree[3]}</strong>
      </article>
      <h2 id="awards">Awards & Recognition</h2>
      <div className="awards">
        {awards.map(([name, date]) => (
          <motion.article
            key={date}
            className="recognition"
            initial={{ y: 12, opacity: 0.5 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Award />
            <h3>{name}</h3>
            {date}
          </motion.article>
        ))}
      </div>
      <h2 id="certifications">Certifications</h2>
      {certificates.map(([name, date]) => (
        <div className="cert" key={name}>
          <BadgeCheck />
          <strong>{name}</strong>
          <span>{date}</span>
        </div>
      ))}
    </>
  )
}
