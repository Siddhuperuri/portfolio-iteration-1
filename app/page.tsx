import Link from 'next/link'
import Image from 'next/image'
import { SITE, SKILL_GROUPS } from '@/content/site'
import { Arrow } from '@/components/Arrow'
import { Reveal } from '@/components/chrome/Reveal'
import { WorkStack } from '@/components/home/WorkStack'

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero__stage">
            <figure className="hero__shot hero__shot--left">
              <Link href="/work/halftone-gambit" className="hero__frame" aria-label="Halftone Gambit case study">
                <Image
                  src="/images/projects/halftone-gambit.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 960px) 30vw, 400px"
                  style={{ objectPosition: '68% 50%' }}
                />
              </Link>
              <figcaption>Halftone Gambit, chess drawn in glyphs</figcaption>
            </figure>

            <figure className="hero__shot hero__shot--center">
              <Link href="/work/tetrix" className="hero__frame" aria-label="Tetrix case study">
                <Image
                  src="/images/projects/tetrix.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 960px) 42vw, 600px"
                  style={{ objectPosition: '73% 50%' }}
                />
              </Link>
            </figure>

            <figure className="hero__shot hero__shot--right">
              <Link href="/work/helios" className="hero__frame" aria-label="Helios case study">
                <Image
                  src="/images/projects/helios.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 960px) 30vw, 400px"
                  style={{ objectPosition: '84% 38%' }}
                />
              </Link>
              <figcaption>
                Designed and built by
                <br />
                {SITE.short} Peruri
              </figcaption>
            </figure>
          </div>

          <h1 id="hero-title" className="hero__mark">
            <span aria-hidden="true">Siddhartha</span>
            <span className="sr-only">{SITE.name}, creative designer</span>
          </h1>

          <p className="hero__lede">
            I design interfaces and then build them: brand systems, websites, 3D games and data
            products, from the first wireframe to the shipped page.
          </p>
          <div className="hero__actions">
            <Link className="link" href="/work">
              See the work <Arrow size={16} />
            </Link>
            <Link className="link" href="/contact">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <WorkStack />

      <section className="section statement" aria-label="Approach">
        <div className="wrap">
          <Reveal>
            <p>
              I design visual systems with clean structure, confident typography and calm surfaces,
              then add <em>only as much motion</em> as it takes to make them feel alive.
            </p>
            <Link href="/about" className="link">
              More about me <Arrow size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="skills-title">What I use</h2>
          </div>
          <Reveal>
            <div className="skills">
              {SKILL_GROUPS.map(g => (
                <div key={g.label}>
                  <h3>{g.label}</h3>
                  <ul>
                    {g.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section cta" aria-labelledby="cta-title">
        <div className="wrap">
          <h2 id="cta-title">Let&rsquo;s build something real.</h2>
          <div className="cta__row">
            <Link className="btn" href="/contact">
              Start a conversation <Arrow size={18} />
            </Link>
            <p>{SITE.status}</p>
          </div>
        </div>
      </section>
    </>
  )
}
