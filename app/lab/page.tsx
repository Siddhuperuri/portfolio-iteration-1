import type { Metadata } from 'next'
import { LabStage } from '@/components/lab/LabStage'

export const metadata: Metadata = {
  title: 'Lab',
  description: 'Interactive interface experiments by Siddhartha: canvas, cursor and image effects you can play with.',
  alternates: { canonical: '/lab' },
}

const EXPERIMENTS = [
  { slug: 'fisheye-grid', title: 'Fisheye grid', note: 'Drag, scroll or use the arrow keys. The lens warps the tiles under the cursor.', wheel: true },
  { slug: 'particle-type', title: 'Particle type', note: 'Move through the letters: they scatter from the cursor and settle back.' },
  { slug: 'dithered-mark', title: 'Dithered mark', note: 'Cover art re-drawn as a field of dithered dots that react to the cursor.' },
  { slug: 'pixel-canvas', title: 'Pixel canvas', note: 'Pixels light up and fade behind the cursor.' },
  { slug: 'pixel-image-trail', title: 'Pixel image trail', note: 'Move over it to uncover the image one square at a time.' },
]

export default function LabPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Lab</h1>
          <p>Small interface experiments, built to find out how an interaction feels. Use a mouse or trackpad for the full effect.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap lab-list">
          {EXPERIMENTS.map(e => (
            <article key={e.slug} className="lab-item" aria-labelledby={`lab-${e.slug}`}>
              <header>
                <h2 id={`lab-${e.slug}`}>{e.title}</h2>
                <p>{e.note}</p>
              </header>
              <LabStage slug={e.slug} wheel={e.wheel} />
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
