import { useState } from 'react'
import './factory.css'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const shifts = [
  {
    name: 'Day',
    fixed: 1800,
    output: [472, 508, 490, 386, 514, 531, 495],
    hours: [4, 2, 3, 14, 2, 0, 2],
  },
  {
    name: 'Night',
    fixed: 1500,
    output: [412, 396, 427, 389, 371, 403, 420],
    hours: [1, 3, 0, 6, 9, 1, 2],
  },
]
const usd = (v: number) =>
  v.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  })
const target = 10
const rate = 45
const material = 6

export default function Factory() {
  const [shift, setShift] = useState('All shifts')
  const [day, setDay] = useState(3)
  const [reduction, setReduction] = useState(0)
  const selected = shifts.filter(
    (s) => shift === 'All shifts' || s.name === shift,
  )
  const sum = (get: (s: (typeof shifts)[number]) => number) =>
    selected.reduce((a, s) => a + get(s), 0)
  const fixed = sum((s) => s.fixed)
  const data = days.map((name, i) => {
    const units = sum((s) => s.output[i])
    const hours = sum((s) => s.hours[i])
    const overtime = hours * rate * (1 - reduction / 100)
    const spend = units * material + fixed + overtime
    return { name, units, hours, overtime, spend, cost: spend / units }
  })
  const total = data.reduce((a, d) => a + d.units, 0)
  const spend = data.reduce((a, d) => a + d.spend, 0)
  const savings =
    (data.reduce((a, d) => a + d.hours, 0) * rate * reduction) / 100
  const focus = data[day]
  const gap = focus.spend - focus.units * target
  const parts = [
    ['Materials', material],
    ['Labor & overhead', fixed / focus.units],
    ['Overtime', focus.overtime / focus.units],
  ] as const
  return (
    <section id="production" className="factory" aria-label="Manufacturing case study">
      <div className="case-copy">
        <small>Manufacturing case study</small>
        <h3>What drives the cost of each unit?</h3>
        <p>
          At Hyve Solutions, I used SQL, Excel and DAX to calculate cost per
          unit, labor hours saved and operating cost variances. I built Power BI
          scorecards so production teams could compare actual output with their
          targets.
        </p>
        <p>
          When a line produces fewer units, the same shift costs more per unit.
          Overtime can widen the gap. This sample week shows how to separate
          those effects.
        </p>
        <strong>Try Thursday’s day shift</strong>
        <p>
          Reduce overtime to zero. Can the line reach $10 per unit at the same
          output?
        </p>
      </div>
      <div className="plant">
        <small>Interactive cost model · Sample data</small>
        <div className="plant-head">
          <h4>Production economics</h4>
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
            ['Weekly output', total.toLocaleString('en-US')],
            ['Cost / unit', usd(spend / total)],
            ['Weekly spend', usd(spend)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="plant-key">$10 target per unit</div>
        <div
          className="plant-chart"
          role="group"
          aria-label="Daily cost per unit. Select a day for the breakdown."
        >
          {data.map((d, i) => (
            <button
              type="button"
              key={d.name}
              aria-pressed={day === i}
              aria-label={
                d.name + ', ' + d.units + ' units at ' + usd(d.cost) + ' each'
              }
              onClick={() => setDay(i)}
            >
              <span>{usd(d.cost)}</span>
              <i style={{ height: (d.cost / 14) * 100 + '%' }}>
                <b style={{ height: (d.overtime / d.spend) * 100 + '%' }} />
                <b style={{ height: (fixed / d.spend) * 100 + '%' }} />
              </i>
              <em>{d.name}</em>
            </button>
          ))}
        </div>
        <div className="plant-note" aria-live="polite">
          <div className="cost-row">
            <b>
              {focus.name} · {focus.units} units
            </b>
            <strong>
              {Math.abs(gap) < 0.005
                ? 'On budget'
                : usd(Math.abs(gap)) +
                  (gap > 0 ? ' over budget' : ' under budget')}
            </strong>
          </div>
          <div className="cost-parts">
            {parts.map(([name, value]) => (
              <div key={name}>
                {name}
                <b>{usd(value)}/unit</b>
              </div>
            ))}
          </div>
        </div>
        <label className="cost-row" htmlFor="overtime-cut">
          Reduce overtime hours <b>{reduction}%</b>
        </label>
        <input
          id="overtime-cut"
          type="range"
          min="0"
          max="100"
          step="5"
          value={reduction}
          onChange={(e) => setReduction(Number(e.target.value))}
        />
        <div className="cost-row">
          <span>Weekly savings at the same output</span>
          <strong>{usd(savings)}</strong>
        </div>
        <details>
          <summary>Model assumptions</summary>
          <p>
            Materials cost $6 per unit. Regular labor and overhead total $1,800
            per day shift and $1,500 per night shift. Each overtime hour costs
            $45. The slider assumes productivity improvements replace overtime
            without reducing output or adding costs. Weekly unit cost equals
            total spend divided by units produced. Daily budget equals actual
            units times $10. Figures are fictional and rounded for display.
          </p>
        </details>
      </div>
    </section>
  )
}
