'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV, SITE } from '@/content/site'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const pathname = usePathname()
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!header.current) return
      header.current.dataset.stuck = String(window.scrollY > 8)
      // On the home page the header sits over the photo hero until the hero scrolls away.
      const hero = pathname === '/' ? document.querySelector('.hero') : null
      header.current.dataset.overHero = String(
        !!hero && window.scrollY < (hero as HTMLElement).offsetHeight - header.current.offsetHeight,
      )
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header ref={header} className="site-header" data-over-hero={pathname === '/' ? 'true' : 'false'}>
      <div className="wrap">
        <Link href="/" className="wordmark" aria-label={`${SITE.short}, home`}>
          S<span className="wordmark__rest">iddhartha</span>
          <span>.</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map(item => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}>
                {item.label}
              </Link>
            )
          })}
          <a className="btn btn--accent" href={`mailto:${SITE.email}`}>
            Email me
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
