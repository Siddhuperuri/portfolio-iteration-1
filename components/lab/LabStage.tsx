'use client'

import { useEffect, useRef, useState } from 'react'
import { CursorDrivenParticleTypography } from './cursor-driven-particle-typography'
import { DitheredLogo } from './dithered-logo'
import { FisheyeInfiniteGrid } from './fisheye-infinite-grid'
import { PixelCanvas } from './pixel-canvas'
import { PixelImageTrail } from './pixel-image-trail'
import './lab.css'

const SHOTS = [
  { image: '/images/projects/tetrix.png', title: 'Tetrix', alt: 'Tetrix main menu' },
  { image: '/images/projects/halftone-gambit.png', title: 'Halftone Gambit', alt: 'Halftone Gambit chess board' },
  { image: '/images/projects/helios.png', title: 'Helios', alt: 'Helios solar calculator' },
  { image: '/images/projects/siddhartha.png', title: 'Siddhartha', alt: 'Siddhartha artwork' },
]

function Experiment({ slug }: { slug: string }) {
  switch (slug) {
    case 'fisheye-grid':
      return (
        <FisheyeInfiniteGrid
          className="h-full w-full"
          gap={0}
          hoverNudge={16}
          inertia={0.94}
          items={SHOTS.map(s => ({ ...s, meta: 'Project' }))}
          lensStrength={0.24}
          theme="dark"
          tileHeight={272}
          tileWidth={238}
          wheelSensitivity={0.42}
        />
      )
    case 'particle-type':
      return (
        <CursorDrivenParticleTypography
          className="h-full w-full"
          color="#f5f5f5"
          dispersionStrength={15}
          fontSize={150}
          particleDensity={6}
          particleSize={1.5}
          returnSpeed={0.08}
          text="SIDDHARTHA"
        />
      )
    case 'dithered-mark':
      return (
        <DitheredLogo
          className="h-full w-full"
          contrast={0}
          dotScale={1}
          gridSize={200}
          imageSrc="/images/projects/tetrix.png"
          invert={false}
          particleColor="#f5f5f5"
          threshold={110}
        />
      )
    case 'pixel-canvas':
      return (
        <PixelCanvas
          className="absolute inset-0"
          colors={['#7a1810', '#ff3d2e', '#f5f5f5']}
          gap={6}
          speed={0.02}
          variant="trail"
        />
      )
    case 'pixel-image-trail':
      return (
        <PixelImageTrail
          alt="Helios solar calculator"
          className="h-full w-full"
          fadeDuration={900}
          maxPixels={84}
          pixelSize={36}
          radius={58}
          src="/images/projects/helios.png"
        />
      )
    default:
      return null
  }
}

/** Mounts an experiment only while it is near the viewport, so a handful of canvases never run at once. */
export function LabStage({ slug, wheel = false }: { slug: string; wheel?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '300px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="lab-stage" data-lenis-prevent={wheel ? '' : undefined}>
      {near ? <Experiment slug={slug} /> : <div className="lab-stage__idle">Loading the experiment…</div>}
    </div>
  )
}
