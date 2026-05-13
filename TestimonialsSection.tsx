'use client'
// components/home/TestimonialsSection.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Social proof carousel using real Google reviews from the site
// Revenue: 4th-party trust (Google reviews) converts better than 1st-party claims.
// Psychology: Overseas client testimonial is featured first — signals trust for
//             the high-value diaspora market (Bahria Town's #1 buyer segment)
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import Link from 'next/link'

// Real Google reviews from elegantdesignpk.com — edited for length
const TESTIMONIALS = [
  {
    name: 'Ihtesham Usmani',
    context: 'Overseas Client · 1 Kanal Build',
    rating: 5,
    excerpt:
      'Being an overseas client, I was initially worried about managing everything from a distance, but their team took complete responsibility. They kept me updated regularly, ensured quality at every stage, and delivered exactly what was promised. Despite my absence, I felt fully involved.',
    highlight: 'Delivered exactly what was promised',
    year: '2025',
  },
  {
    name: 'Waqas Manzar',
    context: 'First-Time Builder · 1 Year Project',
    rating: 5,
    excerpt:
      'Another company took 4 lacs for design work and never delivered anything meaningful. Then I came across Elegant Design, and everything changed. They constructed the grey structure at a pre-agreed cost — not once did they ask for a single extra rupee. They organised a handover ceremony, which made my entire family feel truly special.',
    highlight: 'Not once did they ask for a single extra rupee',
    year: '2025',
  },
  {
    name: 'Brig (R) Kamran',
    context: 'Retired Brigadier · 500 Sq Yard Plot',
    rating: 5,
    excerpt:
      'From the very beginning, their team demonstrated a high level of expertise, transparency, and commitment to quality. The grey structure was executed flawlessly. What truly sets them apart is their customer-centric approach. They have not only built my dream home but have also earned my trust and gratitude.',
    highlight: 'Earned my trust and gratitude',
    year: '2025',
  },
  {
    name: 'Tehmina Waqas',
    context: 'Homeowner · Full Build',
    rating: 5,
    excerpt:
      'We didn\'t have to chase anyone for selections pertaining to designs or materials — it was all organised for us. Their work, in terms of quality and attention to detail, as well as customer service, surpassed all expectations.',
    highlight: 'Surpassed all expectations',
    year: '2025',
  },
  {
    name: 'Ayat Ali',
    context: 'Overseas Client · 4 Properties',
    rating: 5,
    excerpt:
      'We live abroad but even after purchase, he still provides services to take care of our house. He takes care of our property like it\'s his home. After seeing the best services, all our family and friends are now his clients. They provide updates with live video detailing progress every day.',
    highlight: 'Takes care of our property like it\'s his home',
    year: '2025',
  },
  {
    name: 'Sana Yasmin',
    context: 'Repeat Client · Second Project',
    rating: 5,
    excerpt:
      'As it\'s our second time with Elegant Design and Construction Company, we really appreciate the work and efforts of the whole team. You people have done such a great job for us. Me and my husband are fully satisfied.',
    highlight: 'Our second time — fully satisfied again',
    year: '2025',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? 'var(--gold)' : 'var(--gallery-stone)'}
          stroke="none"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(a => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive(a => (a + 1) % TESTIMONIALS.length)

  const current = TESTIMONIALS[active]

  return (
    <section className="section-pad" style={{ background: 'var(--gallery-cream)' }}>
      <div className="container-luxury">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-4">Client Stories</p>
            <h2 className="headline" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
              In Their Own Words
            </h2>
          </div>
          {/* Google badge */}
          <div
            className="flex items-center gap-3 px-5 py-3 border shrink-0"
            style={{ borderColor: 'var(--gallery-stone)', background: 'white' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <p className="text-xs font-medium" style={{ color: 'var(--navy)' }}>4.8 · 57 Google Reviews</p>
            </div>
          </div>
        </div>

        {/* Featured testimonial */}
        <div
          className="grid lg:grid-cols-5 gap-0 border"
          style={{ borderColor: 'var(--gallery-stone)', background: 'white' }}
        >
          {/* Quote column */}
          <div className="lg:col-span-3 p-8 md:p-12">
            <StarRating count={current.rating} />

            {/* Highlight — the pull quote */}
            <blockquote
              className="font-display my-6"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                color: 'var(--navy)',
                fontWeight: 400,
                lineHeight: 1.25,
                fontStyle: 'italic',
              }}
            >
              "{current.highlight}"
            </blockquote>

            {/* Full excerpt */}
            <p className="text-charcoal-light leading-relaxed text-sm mb-8">
              {current.excerpt}
            </p>

            {/* Attribution */}
            <div className="flex items-center gap-4">
              {/* Avatar initials */}
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-medium text-sm"
                style={{ background: 'var(--navy)', color: 'var(--gallery-white)' }}
              >
                {current.name.split(' ').map(n => n[0]).slice(0,2).join('')}
              </div>
              <div>
                <p className="font-medium text-navy text-sm">{current.name}</p>
                <p className="text-xs" style={{ color: 'var(--charcoal-muted)' }}>{current.context}</p>
              </div>
            </div>
          </div>

          {/* Sidebar — navigation + mini reviews */}
          <div
            className="lg:col-span-2 border-t lg:border-t-0 lg:border-l"
            style={{ borderColor: 'var(--gallery-stone)' }}
          >
            {/* Navigation controls */}
            <div
              className="flex items-center justify-between p-6 border-b"
              style={{ borderColor: 'var(--gallery-stone)' }}
            >
              <span className="text-xs font-mono" style={{ color: 'var(--charcoal-muted)' }}>
                {String(active + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-9 h-9 border flex items-center justify-center transition-colors duration-200"
                  style={{ borderColor: 'var(--gallery-stone)' }}
                  aria-label="Previous testimonial"
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.background = 'var(--navy)'
                    el.style.borderColor = 'var(--navy)'
                    el.style.color = 'white'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.background = 'transparent'
                    el.style.borderColor = 'var(--gallery-stone)'
                    el.style.color = 'inherit'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 border flex items-center justify-center transition-colors duration-200"
                  style={{ borderColor: 'var(--gallery-stone)' }}
                  aria-label="Next testimonial"
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.background = 'var(--navy)'
                    el.style.borderColor = 'var(--navy)'
                    el.style.color = 'white'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.background = 'transparent'
                    el.style.borderColor = 'var(--gallery-stone)'
                    el.style.color = 'inherit'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Mini review list */}
            <div className="divide-y" style={{ divideColor: 'var(--gallery-stone)' }}>
              {TESTIMONIALS.slice(0, 4).map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="w-full p-5 text-left transition-colors duration-200"
                  style={{
                    background: active === i ? 'var(--gallery-cream)' : 'transparent',
                    borderLeft: active === i ? '2px solid var(--gold)' : '2px solid transparent',
                  }}
                >
                  <p
                    className="text-sm font-medium mb-1"
                    style={{ color: active === i ? 'var(--navy)' : 'var(--charcoal-light)' }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: 'var(--charcoal-muted)' }}
                  >
                    "{t.highlight}"
                  </p>
                </button>
              ))}
            </div>

            {/* CTA at bottom of testimonials */}
            <div className="p-6">
              <Link
                href="/contact"
                className="btn-primary w-full justify-center text-center"
                style={{ fontSize: '0.75rem', padding: '0.75rem' }}
              >
                Join 400+ Satisfied Families →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
