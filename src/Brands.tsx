import { useMotionPreference } from './useMotionPreference'
import { useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { logos, toolNames } from './technology'
import { groups } from './portfolio'

export function Logo({ name }: { name: string }) {
  const file = logos[name]
  return file ? (
    <img
      className="logo"
      src={'/brands/' + file + '.svg'}
      width="44"
      height="44"
      alt=""
      draggable={false}
    />
  ) : null
}
export function Brands({ tools }: { tools: string[] }) {
  return (
    <ul className="brand-list">
      {tools.map((tool) => (
        <li key={tool}>
          <Logo name={tool} />
          {tool}
        </li>
      ))}
    </ul>
  )
}

const names = Object.keys(logos).filter((key) => key !== 'Azure SQL')
const rows = [names.slice(0, 13), names.slice(13)]
const categories = new Map(
  Object.entries(groups).flatMap(([group, tools]) =>
    tools.map((name) => [name, group] as const),
  ),
)

export function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref)
  const reduced = useMotionPreference()
  const [paused, pause] = useState(false)
  return (
    <section
      id="tools"
      ref={ref}
      className="marquee"
      aria-label="Technology highlights"
      data-moving={visible && !paused && !reduced}
    >
      <div className="wrap rail-head">
        <h2>Technologies & tools</h2>
        {!reduced && (
          <button
            aria-label={paused ? 'Play logo animation' : 'Pause logo animation'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
      {rows.map((row, i) => (
        <div
          key={i}
          className="lane"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget))
              e.currentTarget.scrollLeft = 0
          }}
          tabIndex={0}
          aria-label={'Technology row ' + (i + 1)}
          role="group"
        >
          <div className="track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={!!copy}>
                {row.map((name) => (
                  <li
                    key={name}
                    tabIndex={copy ? -1 : 0}
                    onFocus={(event) => {
                      if (!event.target.matches(':focus-visible')) return
                      const lane = event.currentTarget.closest('.lane')
                      if (lane)
                        lane.scrollLeft =
                          event.currentTarget.offsetLeft -
                          lane.clientWidth / 2 +
                          event.currentTarget.clientWidth / 2
                    }}
                  >
                    <Logo name={name} />
                    <span>{toolNames[name] ?? name}</span>
                    <small>{categories.get(name)}</small>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
