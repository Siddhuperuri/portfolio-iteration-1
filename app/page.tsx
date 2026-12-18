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
        <div className="hero__media">
          <Image
            className="hero__bg"
            src="/images/portrait.jpg"
            alt="Siddhartha in silhouette, wearing glasses, with streaks of warm prism light behind him"
            fill
            priority
            sizes="(max-width: 960px) 100vw, 72vw"
          />
          {/* The same photo with only the subject kept, laid over the headline so he stands in front of it. */}
          <Image
            className="hero__cutout"
            src="/images/portrait-cutout.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 960px) 100vw, 72vw"
          />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <div className="wrap hero__inner">
          <div className="hero__left">
            <p className="hero__tag">
              Creative designer,
              <br />
              based in {SITE.location.replace(', India', '')}.
            </p>
            <h1 id="hero-title" className="hero__title">
              <span className="line"><span>I Design It.</span></span>
              <span className="line"><span>Then I</span></span>
              <span className="line"><span>Build It.</span></span>
            </h1>
          </div>
          <div className="hero__right">
            <p>
              {SITE.short} Peruri, a creative designer working across UI/UX, branding and websites,
              from the first wireframe to the shipped page.
            </p>
            <Link className="pill" href="/work">
              See the work
              <span className="pill__icon">
                <Arrow size={18} />
              </span>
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
