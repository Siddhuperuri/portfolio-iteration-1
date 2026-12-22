'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CAPABILITIES } from '@/content/capabilities'
import { getProject } from '@/content/projects'
import { Arrow } from '@/components/Arrow'

const TOOLS = Array.from(new Set(CAPABILITIES.flatMap(c => c.tools)))

/** Pick a discipline on the left; the tools it uses light up on the right, with the projects that show it. */
export function Capabilities() {
  const [active, setActive] = useState(0)
  const current = CAPABILITIES[active]

  return (
    <section className="section" aria-labelledby="capabilities-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="capabilities-title">What I do, and what I do it with</h2>
        </div>
        <div className="caps">
          <ul className="caps__list">
            {CAPABILITIES.map((c, i) => (
              <li key={c.label}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-controls="capability-detail"
                  onClick={() => setActive(i)}
                >
                  {c.label}
                  <Arrow size={26} />
                </button>
              </li>
            ))}
          </ul>

          <div className="caps__detail" id="capability-detail" aria-live="polite">
            <p className="caps__note">{current.note}</p>
            <ul className="caps__tools" aria-label={`Tools for ${current.label}`}>
              {TOOLS.map(tool => {
                const used = current.tools.includes(tool)
                return (
                  <li key={tool} data-used={used} aria-hidden={!used}>
                    {tool}
                  </li>
                )
              })}
            </ul>
            <p className="caps__proof">
              <span>See it in</span>
              {current.projects.map(slug => (
                <Link key={slug} className="link" href={`/work/${slug}`}>
                  {getProject(slug)?.title}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
