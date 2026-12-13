import {
  ChartNoAxesCombined,
  Database,
  ChartColumnIncreasing,
  PanelsTopLeft,
  Workflow,
  CodeXml,
  type LucideIcon,
} from 'lucide-react'
import { profile } from './portfolio'

const focus: Record<(typeof profile.areas)[number], [LucideIcon, string]> = {
  'Business Intelligence': [
    ChartNoAxesCombined,
    'Build dashboards and reports that give teams a consistent view of performance and progress toward their goals.',
  ],
  'Data Engineering': [
    Database,
    'Connect source systems and prepare reliable data for reporting and analysis.',
  ],
  'Business Analytics': [
    ChartColumnIncreasing,
    'Investigate changes in business performance, identify trends and explain what they mean for the next decision.',
  ],
  'Enterprise Application Development': [
    PanelsTopLeft,
    'Develop Power Platform applications that simplify data entry and coordinate work across teams.',
  ],
  'Business Process Automation': [
    Workflow,
    'Automate recurring reports and route exceptions to the people who can resolve them.',
  ],
  'AI-Assisted Development': [
    CodeXml,
    'Use AI tools to explore implementation options and develop applications around business requirements.',
  ],
}

export default function Focus() {
  return (
    <div className="focus-grid">
      {profile.areas.map((area) => {
        const [Icon, text] = focus[area]
        return (
          <article key={area}>
            <Icon />
            <h3>{area}</h3>
            <p>{text}</p>
          </article>
        )
      })}
    </div>
  )
}
