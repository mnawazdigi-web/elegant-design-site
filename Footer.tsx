// components/layout/Footer.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Revenue: Footer is not an afterthought. It is the last trust signal.
// Every column serves a purpose:
//   Col 1: Brand narrative + Google rating → emotional trust
//   Col 2: Quick links → keep them in the funnel
//   Col 3: Services → SEO + navigation for intent-based visitors
//   Col 4: Contact details → frictionless reach
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'

const FOOTER_SERVICES = [
  { label: 'Architecture Design', href: '/services#architecture' },
  { label: 'Interior Design',     href: '/services#interiors' },
  { label: 'Grey Structure',      href: '/services#grey-structure' },
  { label: 'Finishing',           href: '/services#finishing' },
  { label: 'Home Renovation',     href: '/services#renovation' },
  { label: 'Furnishing',          href: '/services#furnishing' },
]

const FOOTER_COMPANY = [
  { label: 'Our Story',     href: '/about' },
  { label: 'Our Portfolio', href: '/portfolio' },
  { label: 'Our Process',   href: '/#process' },
  { label: 'Client Reviews',href: '/about#testimonials' },
  { label: 'Careers',       href: '/careers' },
  { label: 'Blog',          href: '/blog' },
]

const SOCIAL = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ElegantDesignPk',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/elegantdesignpk',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@elegantdesignpk',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/82088343',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--navy-dark)' }}>

      {/* ── Main footer grid ── */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Col 1: Brand + trust */}
          <div className="lg:col-span-1">
            {/* Logo text mark */}
            <div className="mb-6">
              <p className="font-display text-white text-2xl" style={{ fontWeight: 300 }}>
                Elegant
              </p>
              <p className="text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--gold)' }}>
                Design & Construction
              </p>
            </div>

            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Rawalpindi & Islamabad's most trusted construction partner since 2000.
              Building legacy homes for families across Pakistan and overseas.
            </p>

            {/* Google rating */}
            <div
              className="flex items-center gap-3 p-4 border"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
            >
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <div>
                <p className="text-white text-xs font-medium">4.8 / 5 Google Rating</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>57 verified reviews</p>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {SOCIAL.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 flex items-center justify-center border transition-colors duration-200"
                  style={{
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.borderColor = 'var(--gold)'
                    el.style.color = 'var(--gold)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.borderColor = 'rgba(255,255,255,0.15)'
                    el.style.color = 'rgba(255,255,255,0.5)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Company */}
          <div>
            <p className="eyebrow mb-6" style={{ color: 'var(--gold)', fontSize: '0.65rem' }}>Company</p>
            <ul className="space-y-3">
              {FOOTER_COMPANY.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <p className="eyebrow mb-6" style={{ color: 'var(--gold)', fontSize: '0.65rem' }}>Services</p>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <p className="eyebrow mb-6" style={{ color: 'var(--gold)', fontSize: '0.65rem' }}>Get in Touch</p>
            <div className="space-y-5">

              {/* Address */}
              <div>
                <p className="text-xs font-medium mb-1 tracking-wide uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Office
                </p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                  1st Floor, Building #166<br />
                  Bahria Springs, Phase 7<br />
                  Bahria Town, Rawalpindi
                </p>
              </div>

              {/* Phone */}
              <div>
                <p className="text-xs font-medium mb-1 tracking-wide uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Phone
                </p>
                <a
                  href="tel:+923314222224"
                  className="text-sm block"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  +92 331 4222224
                </a>
                <a
                  href="tel:05184868674"
                  className="text-sm block mt-1"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  (051) 8486874
                </a>
              </div>

              {/* Hours */}
              <div>
                <p className="text-xs font-medium mb-1 tracking-wide uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Office Hours
                </p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Mon – Sat · 11:00 AM – 7:00 PM
                </p>
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="btn-primary w-full justify-center text-center"
                style={{
                  background: 'var(--gold)',
                  borderColor: 'var(--gold)',
                  color: 'var(--navy)',
                  fontSize: '0.75rem',
                  padding: '0.75rem 1rem',
                }}
              >
                Begin Your Project Brief →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer bottom bar ── */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="container-luxury py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {year} Elegant Design & Construction (Pvt) Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Code of Conduct', 'Health & Safety'].map(l => (
              <Link
                key={l}
                href={`/${l.toLowerCase().replace(/ /g, '-')}`}
                className="text-xs"
                style={{ color: 'rgba(255,255,255,0.3)' }}
              >
                {l}
              </Link>
            ))}
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Crafted by Digital Fanatics
          </p>
        </div>
      </div>
    </footer>
  )
}


// ─────────────────────────────────────────────────────────────────────────────
// app/contact/page.tsx — Contact page wrapper
// ─────────────────────────────────────────────────────────────────────────────

/*
import type { Metadata } from 'next'
import ProjectBriefing from '@/components/contact/ProjectBriefing'

export const metadata: Metadata = {
  title: 'Begin Your Project — Free Consultation',
  description:
    'Start your legacy home project with Elegant Design & Construction. Complete our 5-minute Project Brief and receive a personalised proposal within 2 business hours.',
}

export default function ContactPage() {
  return <ProjectBriefing />
}
*/
