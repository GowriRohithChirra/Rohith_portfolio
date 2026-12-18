import { useState } from 'react'
import './factory.css'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const shifts = [
  {
    name: 'Day',
    goal: 500,
    output: [472, 508, 490, 386, 514, 531, 495],
    defects: [8, 4, 6, 19, 5, 4, 6],
  },
  {
    name: 'Night',
    goal: 400,
    output: [412, 396, 427, 389, 371, 403, 420],
    defects: [4, 9, 5, 6, 10, 5, 3],
  },
]
const number = (n: number) => n.toLocaleString('en-US')
const pct = (n: number) => (100 * n).toFixed(1) + '%'

export default function Factory() {
  const [shift, setShift] = useState('All shifts')
  const [day, setDay] = useState(3)
  const selected = shifts.filter(
    (s) => shift === 'All shifts' || shift === s.name,
  )
  const sum = (get: (s: (typeof shifts)[number]) => number) =>
    selected.reduce((a, s) => a + get(s), 0)
  const goal = sum((s) => s.goal)
  const data = days.map((name, i) => ({
    name,
    units: sum((s) => s.output[i]),
    rejects: sum((s) => s.defects[i]),
  }))
  const total = data.reduce((a, d) => a + d.units, 0)
  const rejected = data.reduce((a, d) => a + d.rejects, 0)
  const focus = data[day]
  const gap = focus.units - goal
  return (
    <section className="factory" aria-label="Manufacturing case study">
      <div className="case-copy">
        <small>Featured case study</small>
        <h3>Manufacturing operations &amp; quality</h3>
        <p>
          Supervisors needed to see where production fell short and whether
          quality issues appeared on the same shift. I built Power Apps forms
          for operators to record production counts, stock movements and quality
          observations in SharePoint.
        </p>
        <p>
          Power Automate routed the records into a shared workflow. I built
          Power BI views for operators, supervisors and managers to compare
          daily output with targets and investigate exceptions.
        </p>
        <strong>45% less manual data collection</strong>
        <strong>30% faster response to operational issues</strong>
      </div>
      <div className="plant">
        <small>Interactive demo · Sample data</small>
        <div className="plant-head">
          <h4>Weekly production</h4>
          <select
            aria-label="Production shift"
            value={shift}
            onChange={(e) => setShift(e.target.value)}
          >
            {['All shifts', 'Day', 'Night'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <dl>
          {[
            ['Units made', number(total)],
            ['Target met', pct(total / (7 * goal))],
            ['Defect rate', pct(rejected / total)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div
          className="plant-chart"
          role="group"
          aria-label="Choose a day to inspect"
        >
          {data.map((d, i) => (
            <button
              type="button"
              key={d.name}
              aria-pressed={day === i}
              aria-label={
                d.name + ', ' + d.units + ' units, ' + d.rejects + ' defective'
              }
              onClick={() => setDay(i)}
            >
              <span>{d.units}</span>
              <i style={{ height: (d.units / goal) * 72 + '%' }} />
              <em>{d.name}</em>
            </button>
          ))}
        </div>
        <div className="plant-key">Daily target · {number(goal)} units</div>
        <div className="plant-note" aria-live="polite">
          <b>
            {focus.name} · {shift}
          </b>{' '}
          ·{' '}
          {gap === 0
            ? 'On target'
            : Math.abs(gap) +
              ' units ' +
              (gap < 0 ? 'below' : 'above') +
              ' target'}{' '}
          · {focus.rejects} defective ({pct(focus.rejects / focus.units)})
        </div>
        <details>
          <summary>How to read this report</summary>
          <p>
            This browser demo recreates the analysis with fictional figures.
            Choose a shift and select a day to inspect it. Target attainment
            divides total output by planned output. The defect rate divides
            defective units by total output. Compare Thursday’s shifts to see
            which accounts for most of the shortfall.
          </p>
        </details>
      </div>
    </section>
  )
}
