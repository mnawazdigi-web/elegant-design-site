// app/layout.tsx
// The global shell. Every page inherits this.
// Revenue logic: Navbar CTA and Footer trust signals appear on EVERY page — no dead ends.

import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Elegant Design & Construction | Legacy Homes in Rawalpindi & Islamabad',
    template: '%s | Elegant Design & Construction',
  },
  description:
    'Since 2000, Elegant Design & Construction has built 400+ legacy homes in Bahria Town. Architecture. Interiors. Grey Structure. One team. Zero compromises.',
  keywords: ['construction company rawalpindi', 'bahria town construction', 'luxury homes islamabad', 'architecture design pakistan'],
  openGraph: {
    siteName: 'Elegant Design & Construction',
    type: 'website',
    locale: 'en_PK',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {/* Sticky nav — always in view */}
        <Navbar />

        {/* Page content */}
        <main>{children}</main>

        {/* Footer — trust signals + final CTA */}
        <Footer />
      </body>
    </html>
  )
}


// ─────────────────────────────────────────────────────────────────────────────
// components/layout/Navbar.tsx
// Revenue logic: The navbar is a conversion tool.
// "Begin Your Project" is always one click away.
// ─────────────────────────────────────────────────────────────────────────────

/*
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'Our Work',   href: '/portfolio' },
  { label: 'Services',   href: '/services' },
  { label: 'About',      href: '/about' },
  { label: 'Process',    href: '/#process' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [heroRegion, setHeroRegion] = useState(true) // true = over dark hero

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      setHeroRegion(y < window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        scrolled
          ? 'bg-gallery-white/95 backdrop-blur-md shadow-navbar'
          : 'bg-transparent',
      ].join(' ')}
      style={{ height: 'var(--nav-height)' }}
    >
      <div className="container-luxury h-full flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/elegant-logo.png"
            alt="Elegant Design & Construction"
            width={48}
            height={48}
            className="w-10 h-10 object-contain"
          />
          <div className="hidden sm:block">
            <p
              className="font-display text-lg leading-none"
              style={{ color: scrolled ? 'var(--navy)' : '#FAF8F4' }}
            >
              Elegant
            </p>
            <p
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{ color: scrolled ? 'var(--gold)' : 'var(--gold)' }}
            >
              Design & Construction
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={[
                'text-sm font-medium tracking-wide transition-colors duration-200',
                scrolled
                  ? 'text-charcoal hover:text-navy'
                  : 'text-white/85 hover:text-white',
              ].join(' ')}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA — The Revenue Button */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Phone — immediate trust signal */}
          <a
            href="tel:+923314222224"
            className="text-sm tracking-wide"
            style={{ color: scrolled ? 'var(--charcoal-muted)' : 'rgba(255,255,255,0.7)' }}
          >
            +92 331 4222224
          </a>

          {/* Primary CTA */}
          <Link href="/contact" className="btn-primary" style={{ padding: '0.625rem 1.5rem' }}>
            Begin Your Project
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-[5px] w-6">
            {[0,1,2].map(i => (
              <span
                key={i}
                className="block h-px w-full transition-all duration-300"
                style={{ background: scrolled ? 'var(--charcoal)' : 'white' }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-gallery-white border-t border-gallery-stone">
          <div className="container-luxury py-6 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-charcoal font-medium text-base py-2 border-b border-gallery-stone"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-primary mt-4 justify-center"
              onClick={() => setMenuOpen(false)}
            >
              Begin Your Project →
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
*/
