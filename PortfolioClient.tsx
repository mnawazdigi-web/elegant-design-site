'use client'
// components/portfolio/PortfolioClient.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Client component: filter bar + masonry grid + hover overlays
// Revenue: "Build Something Like This" CTA on every card. No dead ends.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'

// ── TYPES ──────────────────────────────────────────────────────────────────
type Category = 'All' | 'Architecture' | 'Interiors' | 'Full Build' | 'Renovation'

interface Project {
  id: string
  title: string
  location: string
  size: string
  category: Category
  image: string
  tags: string[]
  year: number
}

// ── PROJECT DATA ────────────────────────────────────────────────────────────
// Replace image paths with real photos from elegantdesignpk.com portfolio
const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: '2.5 Kanal Modern Villa',
    location: 'Spring North, Phase 7, Rawalpindi',
    size: '2.5 Kanal',
    category: 'Full Build',
    image: '/images/projects/2-5-kanal-spring-north.jpg',
    tags: ['Modern', 'Villa', 'Rawalpindi'],
    year: 2024,
  },
  {
    id: 'p2',
    title: '1.2 Kanal Contemporary Residence',
    location: 'Bahria Town Phase 2, Islamabad',
    size: '1.2 Kanal',
    category: 'Architecture',
    image: '/images/projects/1-2-kanal-bahria-2.jpg',
    tags: ['Contemporary', 'Islamabad'],
    year: 2024,
  },
  {
    id: 'p3',
    title: '14 Marla Overseas Residence',
    location: 'Overseas 6, Bahria Phase 8',
    size: '14 Marla',
    category: 'Full Build',
    image: '/images/projects/14-marla-overseas-6.jpg',
    tags: ['Overseas Client', 'Premium'],
    year: 2024,
  },
  {
    id: 'p4',
    title: '10 Marla Sector N',
    location: 'Sector N, Bahria Phase 8',
    size: '10 Marla',
    category: 'Architecture',
    image: '/images/projects/10-marla-sector-n.jpg',
    tags: ['Architecture', 'Bahria'],
    year: 2023,
  },
  {
    id: 'p5',
    title: '10 Marla Interior Transformation',
    location: 'Sector E, Bahria Phase 8',
    size: '10 Marla',
    category: 'Interiors',
    image: '/images/projects/10-marla-sector-e.jpg',
    tags: ['Interiors', 'Modern'],
    year: 2024,
  },
  {
    id: 'p6',
    title: '1 Kanal Premium Overseas Home',
    location: 'Overseas 5, Bahria Phase 8',
    size: '1 Kanal',
    category: 'Full Build',
    image: '/images/projects/1-kanal-overseas-5.jpg',
    tags: ['Overseas', 'Luxury'],
    year: 2023,
  },
  {
    id: 'p7',
    title: 'DHA Luxury Interior Project',
    location: 'DHA, Islamabad',
    size: '1 Kanal',
    category: 'Interiors',
    image: '/images/projects/dha-interiors.jpg',
    tags: ['DHA', 'Interiors', 'Premium'],
    year: 2025,
  },
  {
    id: 'p8',
    title: '500 Sq Yard Commercial Renovation',
    location: 'Bahria Town, Rawalpindi',
    size: '500 sq yd',
    category: 'Renovation',
    image: '/images/projects/commercial-renovation.jpg',
    tags: ['Commercial', 'Renovation'],
    year: 2023,
  },
  {
    id: 'p9',
    title: 'Executive Office Interior',
    location: 'Bahria Springs, Phase 7',
    size: 'Commercial',
    category: 'Interiors',
    image: '/images/projects/office-interior.jpg',
    tags: ['Office', 'Commercial', 'Interiors'],
    year: 2024,
  },
]

// ── FILTER CONFIG ───────────────────────────────────────────────────────────
const FILTERS: Category[] = ['All', 'Architecture', 'Interiors', 'Full Build', 'Renovation']

// ── COMPONENT ───────────────────────────────────────────────────────────────
export default function PortfolioClient() {
  const [active, setActive] = useState<Category>('All')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  // Pure filter — no pagination needed for this project count
  const filtered = active === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active)

  const handleFilter = useCallback((cat: Category) => {
    setActive(cat)
  }, [])

  return (
    <section className="section-pad" style={{ background: 'var(--gallery-white)' }}>
      <div className="container-luxury">

        {/* ── Filter Bar ── */}
        <div className="flex flex-wrap gap-3 mb-12 items-center">
          <span className="text-xs tracking-[0.12em] uppercase text-charcoal-muted mr-2">
            Filter by
          </span>
          {FILTERS.map(cat => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className="transition-all duration-200"
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.8125rem',
                fontFamily: 'Jost, sans-serif',
                fontWeight: 500,
                letterSpacing: '0.06em',
                border: '1px solid',
                cursor: 'pointer',
                borderColor: active === cat ? 'var(--navy)' : 'var(--gallery-stone)',
                background: active === cat ? 'var(--navy)' : 'transparent',
                color: active === cat ? 'var(--gallery-white)' : 'var(--charcoal-light)',
              }}
            >
              {cat}
              {/* Count badge */}
              <span
                className="ml-2"
                style={{
                  fontSize: '0.6875rem',
                  color: active === cat ? 'var(--gold)' : 'var(--charcoal-muted)',
                }}
              >
                {cat === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === cat).length}
              </span>
            </button>
          ))}

          {/* Result count */}
          <span
            className="ml-auto text-sm"
            style={{ color: 'var(--charcoal-muted)' }}
          >
            Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* ── Masonry Grid ── */}
        {/*
          CSS columns masonry: avoids heavy libraries.
          Items flow top-to-bottom within each column.
          Aspect ratio varies by category to create visual rhythm.
        */}
        <div className="portfolio-grid">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="portfolio-item group"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden"
                style={{
                  // Alternate aspect ratios for masonry visual variety
                  aspectRatio:
                    project.category === 'Interiors' ? '4/5'
                    : project.size.includes('2.5') ? '3/4'
                    : '4/3',
                }}
              >
                {/*
                  TEAM NOTE: Replace these with real Next.js <Image> components
                  once photos are in /public/images/projects/
                  The placeholder divs below simulate the masonry rhythm.
                */}
                <div
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg,
                      hsl(${(PROJECTS.indexOf(project) * 37) % 360}, 12%, 78%) 0%,
                      hsl(${(PROJECTS.indexOf(project) * 37 + 40) % 360}, 8%, 65%) 100%
                    )`,
                    // In production: use next/image with real photos
                  }}
                />

                {/* Hover overlay */}
                <div className="portfolio-overlay">
                  {/* Category pill */}
                  <div className="w-full">
                    <span
                      className="text-xs font-medium tracking-wider uppercase px-2 py-1"
                      style={{ color: 'var(--gold)', background: 'rgba(17,29,51,0.6)' }}
                    >
                      {project.category}
                    </span>

                    <h3
                      className="font-display text-white mt-2"
                      style={{ fontSize: '1.25rem', fontWeight: 400, lineHeight: 1.2 }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-white/60 text-xs mt-1">
                      {project.size} · {project.location}
                    </p>

                    {/* Inline CTA on every card */}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 mt-4 text-xs tracking-wider uppercase"
                      style={{ color: 'var(--gold)' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Build Something Like This
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Below-image label — visible always */}
              <div className="pt-3 pb-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className="font-display text-navy"
                      style={{ fontSize: '1.0625rem', fontWeight: 400 }}
                    >
                      {project.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--charcoal-muted)' }}>
                      {project.location} · {project.year}
                    </p>
                  </div>
                  <span
                    className="text-xs tracking-wide shrink-0 mt-1"
                    style={{ color: 'var(--charcoal-muted)' }}
                  >
                    {project.size}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Portfolio Footer CTA — Revenue: Never let the page end ── */}
        <div
          className="mt-20 py-16 px-12 border flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{ borderColor: 'var(--gallery-stone)', background: 'var(--gallery-cream)' }}
        >
          <div className="text-center lg:text-left">
            <p className="eyebrow mb-3">Your Project Belongs Here</p>
            <h2
              className="font-display text-navy"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 400, lineHeight: 1.15 }}
            >
              Ready to Build Your<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Legacy Home?</em>
            </h2>
            <p className="text-charcoal-light text-sm mt-3 max-w-md">
              Your project could be on this page in 18 months. Begin with a
              5-minute Project Brief — free, no obligation, no salesman.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link href="/contact" className="btn-primary">
              Begin Your Project Brief →
            </Link>
            <a href="tel:+923314222224" className="btn-ghost">
              Call +92 331 4222224
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
