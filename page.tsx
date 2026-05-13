// app/page.tsx — Home Page: The Conversion Masterpiece
// ─────────────────────────────────────────────────────
// Every section answers one of the Three Fears:
//   Fear 1: Aesthetic Failure     → Hero + Featured Work
//   Fear 2: Structural Integrity  → Trust Bar + Process
//   Fear 3: Financial Transparency → Transform Section + CTA

import HeroSection from '@/components/home/HeroSection'
import TrustBar from '@/components/home/TrustBar'
import TransformSection from '@/components/home/TransformSection'
import FeaturedWork from '@/components/home/FeaturedWork'
import ProcessSection from '@/components/home/ProcessSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CtaBanner from '@/components/home/CtaBanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <TransformSection />
      <FeaturedWork />
      <ProcessSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  )
}


// ─────────────────────────────────────────────────────────────────────────────
// components/home/HeroSection.tsx
// THE CONVERSION MASTERPIECE
// Ken Burns hero. "Building a Legacy" copy. One CTA and one secondary.
// Revenue: Dual CTA — high intent (Begin Project) + low intent (See Our Work)
// ─────────────────────────────────────────────────────────────────────────────

/*
'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

// Headline words — each animates in with a stagger
const HEADLINE_WORDS = ['Building', 'Your', 'Legacy,', 'One', 'Room', 'at', 'a', 'Time.']

export default function HeroSection() {
  const wordsRef = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    // Staggered word reveal on mount
    wordsRef.current.forEach((word, i) => {
      if (!word) return
      word.style.opacity = '0'
      word.style.transform = 'translateY(20px)'
      setTimeout(() => {
        word.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        word.style.opacity = '1'
        word.style.transform = 'translateY(0)'
      }, 400 + i * 80)
    })
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: 'var(--nav-height)' }}
    >
      {/* ── Ken Burns Background ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-cover animate-ken-burns"
          style={{
            // Use the best villa project photo from the portfolio
            backgroundImage: `url('/images/hero-villa-bahria.jpg')`,
          }}
        />
        {/* Directional overlay — dark on left for text readability, reveals image right */}
        <div
          className="absolute inset-0 hero-overlay"
          style={{
            background: 'linear-gradient(135deg, rgba(17,29,51,0.78) 0%, rgba(17,29,51,0.45) 45%, rgba(17,29,51,0.1) 100%)'
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="container-luxury relative z-10 pt-16 pb-24">
        <div className="max-w-3xl">

          {/* Eyebrow — builds credibility before the hook */}
          <p className="eyebrow mb-6" style={{ color: 'var(--gold)', animationDelay: '0.1s' }}>
            Rawalpindi & Islamabad · Est. 2000 · 400+ Legacy Homes
          </p>

          {/* Main headline — word-by-word reveal */}
          <h1
            className="font-display text-white mb-8 leading-none"
            style={{
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              letterSpacing: '-0.02em',
              fontWeight: 400,
            }}
          >
            {HEADLINE_WORDS.map((word, i) => (
              <span
                key={i}
                ref={el => { if (el) wordsRef.current[i] = el }}
                className="inline-block mr-[0.25em]"
              >
                {/* Italic treatment for "Legacy" */}
                {word === 'Legacy,' ? <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>{word}</em> : word}
              </span>
            ))}
          </h1>

          {/* Sub-copy — outcome-speak, not feature-speak */}
          <p
            className="text-white/75 mb-10 max-w-xl"
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.7',
              fontWeight: 300,
              opacity: 0,
              animation: 'fadeUp 0.8s 1.2s ease-out forwards',
            }}
          >
            You have spent years earning this. In 18 months, we transform that
            ambition into a home your children will fight over — built to the
            exacting standards of Pakistan's most trusted construction team.
          </p>

          {/* Dual CTA */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: 0,
              animation: 'fadeUp 0.8s 1.5s ease-out forwards',
            }}
          >
            {/* High intent */}
            <Link
              href="/contact"
              className="btn-primary"
              style={{ background: 'var(--gold)', borderColor: 'var(--gold)', color: '#1B2A4A' }}
            >
              Begin Your Legacy
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>

            {/* Low intent — visual proof */}
            <Link
              href="/portfolio"
              className="btn-ghost"
              style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}
            >
              View 400+ Projects
            </Link>
          </div>

          {/* Social proof strip — Google rating */}
          <div
            className="flex items-center gap-4 mt-12 pt-8 border-t"
            style={{
              borderColor: 'rgba(255,255,255,0.15)',
              opacity: 0,
              animation: 'fadeUp 0.8s 1.8s ease-out forwards',
            }}
          >
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => (
                <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p className="text-white/70 text-sm">
              <span className="text-white font-medium">4.8 / 5</span> — 57 Google Reviews
            </p>
            <span className="text-white/30">|</span>
            <p className="text-white/70 text-sm">
              <span className="text-white font-medium">25+</span> Years of Zero Compromises
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0, animation: 'fadeUp 0.8s 2.2s ease-out forwards' }}
      >
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/20 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-1/2 bg-white/60"
            style={{ animation: 'slideDown 1.5s ease-in-out infinite' }}
          />
        </div>
      </div>
    </section>
  )
}
*/


// ─────────────────────────────────────────────────────────────────────────────
// components/home/TrustBar.tsx
// Answers Fear #2: "Are they actually experienced?"
// Revenue: Numbers build credibility before the visitor scrolls further.
// ─────────────────────────────────────────────────────────────────────────────

/*
'use client'

const STATS = [
  { value: '400+', label: 'Legacy Homes Built',         sub: 'Since 2000' },
  { value: '50+',  label: 'Commercial Projects',        sub: 'Offices, Plazas, Retail' },
  { value: '25+',  label: 'Years of Zero Compromises',  sub: 'Bahria Town & Beyond' },
  { value: '4.8',  label: 'Google Rating',              sub: '57 Verified Reviews' },
  { value: '100%', label: 'On-Time Delivery Record',    sub: 'Grey Structure Guarantee' },
]

export default function TrustBar() {
  return (
    <section
      className="border-y"
      style={{
        background: 'var(--navy)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <div className="container-luxury py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x divide-white/10">
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center lg:px-8 first:pl-0 last:pr-0">
              {/* Number */}
              <p
                className="font-display text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 300, lineHeight: 1 }}
              >
                {stat.value}
              </p>
              {/* Label */}
              <p className="text-white/60 text-sm font-medium mt-2 leading-tight">{stat.label}</p>
              {/* Sub */}
              <p className="eyebrow mt-1" style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
*/


// ─────────────────────────────────────────────────────────────────────────────
// components/home/TransformSection.tsx
// The "Three Fears" answer — the emotional core of the site.
// Revenue: Converts browsers to leads by speaking their anxiety in their language.
// ─────────────────────────────────────────────────────────────────────────────

/*
'use client'

import Link from 'next/link'

const OUTCOMES = [
  {
    fear: 'Fear: "What if it doesn't look like my vision?"',
    headline: 'Your Vision, Rendered Before a Single Brick is Laid',
    body:
      'Every project begins with a full 3D walkthrough of your home — before we touch the ground. You approve every wall, every window, every corner. If it doesn't feel right in the render, we change it. Not after construction.',
    cta: { label: 'See the Design Process', href: '/services#architecture' },
    icon: '◈',
    number: '01',
  },
  {
    fear: 'Fear: "Will the structure hold for my grandchildren?"',
    headline: 'A Foundation Your Grandchildren Will Inherit',
    body:
      'We use Grade-50 steel and tested concrete mix ratios on every grey structure — not because it's required, but because your family will live in this home for generations. Our on-site structural engineer signs off on every pour.',
    cta: { label: 'Our Structural Standards', href: '/services#grey-structure' },
    icon: '◎',
    number: '02',
  },
  {
    fear: 'Fear: "Will they squeeze more money out of me?"',
    headline: 'The Price We Quote is the Price You Pay',
    body:
      'Our grey structure contracts are fixed-rate — written into the agreement. No surprise invoices. No "market price fluctuations." You have a budget; we build a home within it. If anything changes, you approve it first.',
    cta: { label: 'Request Transparent Pricing', href: '/contact' },
    icon: '◇',
    number: '03',
  },
]

export default function TransformSection() {
  return (
    <section className="section-pad" style={{ background: 'var(--gallery-white)' }}>
      <div className="container-luxury">

        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Why Clients Choose Us</p>
          <h2 className="headline" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
            We Know What Keeps You Up at 2 AM
          </h2>
          <p className="text-charcoal-light mt-6" style={{ fontSize: '1.0625rem' }}>
            Building a luxury home in Pakistan means navigating builders who cut corners,
            timelines that stretch to infinity, and budgets that multiply like interest.
            Here is exactly how we solve each of those fears.
          </p>
        </div>

        {/* Three fears grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {OUTCOMES.map((outcome, i) => (
            <div
              key={i}
              className="group relative border-t-2 pt-8"
              style={{ borderTopColor: 'var(--gold)' }}
            >
              {/* Number */}
              <p
                className="font-display absolute -top-6 right-0 text-8xl leading-none select-none"
                style={{ color: 'var(--gallery-stone)', fontWeight: 300 }}
              >
                {outcome.number}
              </p>

              {/* Icon */}
              <p className="text-3xl mb-4" style={{ color: 'var(--navy)' }}>
                {outcome.icon}
              </p>

              {/* Fear — the hook */}
              <p className="text-xs font-medium tracking-wide text-charcoal-muted mb-3 italic">
                {outcome.fear}
              </p>

              {/* Headline */}
              <h3
                className="font-display mb-4"
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 1.875rem)',
                  color: 'var(--navy)',
                  fontWeight: 400,
                  lineHeight: 1.2,
                }}
              >
                {outcome.headline}
              </h3>

              {/* Body */}
              <p className="text-charcoal-light leading-relaxed mb-6 text-sm">
                {outcome.body}
              </p>

              {/* CTA */}
              <Link href={outcome.cta.href} className="link-gold">
                {outcome.cta.label} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
*/


// ─────────────────────────────────────────────────────────────────────────────
// components/home/FeaturedWork.tsx
// Revenue: Portfolio preview creates desire. Each card ends with a CTA.
// ─────────────────────────────────────────────────────────────────────────────

/*
'use client'

import Link from 'next/link'
import Image from 'next/image'

// These are pulled from your actual project portfolio
const FEATURED = [
  {
    title: '2.5 Kanal Modern Design Villa',
    location: 'Spring North, Phase 7, Rawalpindi',
    category: 'Architecture + Interiors',
    size: '2.5 Kanal',
    image: '/images/project-2-5-kanal-villa.jpg',
    href: '/portfolio/2-5-kanal-spring-north',
  },
  {
    title: '1.2 Kanal Bahria Phase 2 Villa',
    location: 'Bahria Town Phase 2, Islamabad',
    category: 'Architecture',
    size: '1.2 Kanal',
    image: '/images/project-1-2-kanal-bahria-2.jpg',
    href: '/portfolio/1-2-kanal-bahria-phase-2',
  },
  {
    title: '14 Marla Premium Overseas Residence',
    location: 'Overseas 6, Bahria Town Phase 8',
    category: 'Full Build',
    size: '14 Marla',
    image: '/images/project-14-marla-overseas.jpg',
    href: '/portfolio/14-marla-overseas-6',
  },
]

export default function FeaturedWork() {
  return (
    <section className="section-pad" style={{ background: 'var(--gallery-cream)' }}>
      <div className="container-luxury">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-4">Selected Projects</p>
            <h2 className="headline" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
              See Our Work in Action
            </h2>
          </div>
          <Link href="/portfolio" className="btn-ghost shrink-0">
            View All 400+ Projects
          </Link>
        </div>

        {/* Featured grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {FEATURED.map((project, i) => (
            <Link
              key={i}
              href={project.href}
              className="group card-luxury block overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: i === 0 ? '4/5' : '4/4' }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className="text-xs font-medium tracking-wide uppercase px-3 py-1.5"
                    style={{ background: 'rgba(17,29,51,0.75)', color: 'var(--gold)', backdropFilter: 'blur(8px)' }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <p className="eyebrow mb-2" style={{ color: 'var(--charcoal-muted)' }}>
                  {project.size} · {project.location}
                </p>
                <h3
                  className="font-display text-navy"
                  style={{ fontSize: '1.375rem', fontWeight: 400 }}
                >
                  {project.title}
                </h3>
                <div
                  className="flex items-center gap-2 mt-4 text-xs tracking-wider uppercase"
                  style={{ color: 'var(--gold)' }}
                >
                  View Project
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Revenue: don't let this section end without a lead hook */}
        <div
          className="mt-14 p-8 border flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderColor: 'var(--gallery-stone)', background: 'white' }}
        >
          <div>
            <p className="font-display text-navy" style={{ fontSize: '1.5rem', fontWeight: 400 }}>
              Build Something Like This
            </p>
            <p className="text-charcoal-light text-sm mt-1">
              Tell us your vision in 5 minutes. We'll tell you exactly how to achieve it.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Begin Your Project Brief →
          </Link>
        </div>
      </div>
    </section>
  )
}
*/


// ─────────────────────────────────────────────────────────────────────────────
// components/home/ProcessSection.tsx
// "How do you actually work?" — Answers the uncertainty that kills leads.
// Revenue: Demystifying the process reduces friction to commitment.
// ─────────────────────────────────────────────────────────────────────────────

/*
const STEPS = [
  {
    number: '01',
    title: 'The Brief',
    duration: 'Day 1',
    description:
      'You complete our 5-minute Project Briefing form online. No calls, no salesman. We review your plot size, vision, and budget before we ever meet.',
    icon: '📋',
  },
  {
    number: '02',
    title: 'The Consultation',
    duration: 'Week 1',
    description:
      'We meet in our Bahria Town showroom or on-site. You walk through completed similar projects. We align on vision. Zero obligation at this stage.',
    icon: '🤝',
  },
  {
    number: '03',
    title: 'The 3D Proposal',
    duration: 'Week 2–3',
    description:
      'Full 3D renders + structural drawings + itemised fixed-rate quotation. You see your home before signing anything. Revision rounds included.',
    icon: '🏛️',
  },
  {
    number: '04',
    title: 'The Build',
    duration: 'Month 1–16',
    description:
      'Daily video updates. Dedicated site engineer. Monthly budget reconciliation. You always know where your money went and what happens next.',
    icon: '🔨',
  },
  {
    number: '05',
    title: 'The Handover',
    duration: 'Final Month',
    description:
      'Formal handover ceremony. Snagging walk-through. 12-month structural warranty. You receive the keys to a home that is exactly what you signed for.',
    icon: '🔑',
  },
]

export default function ProcessSection() {
  return (
    <section className="section-pad" style={{ background: 'var(--navy)' }} id="process">
      <div className="container-luxury">

        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4" style={{ color: 'var(--gold)' }}>How We Work</p>
          <h2 className="headline text-white" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
            From First Conversation<br />to Handing You the Keys
          </h2>
          <p className="text-white/60 mt-6">
            No mystery. No surprises. Here is exactly what happens when you choose Elegant
            Design & Construction — step by step, week by week.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-0 relative">
          {/* Connecting line */}
          <div
            className="hidden md:block absolute top-10 left-[10%] right-[10%] h-px"
            style={{ background: 'rgba(197,165,90,0.3)' }}
          />

          {STEPS.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center px-4 mb-8 md:mb-0">
              {/* Circle */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6 relative z-10 border-2"
                style={{
                  background: 'var(--navy-dark)',
                  borderColor: 'var(--gold)',
                  fontSize: '2rem',
                }}
              >
                {step.icon}
              </div>

              {/* Duration badge */}
              <span
                className="eyebrow mb-2"
                style={{ color: 'var(--gold)', fontSize: '0.6rem' }}
              >
                {step.duration}
              </span>

              {/* Title */}
              <h3 className="font-display text-white text-xl mb-3" style={{ fontWeight: 400 }}>
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA at the end of process */}
        <div className="text-center mt-16">
          <Link href="/contact" className="btn-primary" style={{ background: 'var(--gold)', borderColor: 'var(--gold)', color: 'var(--navy)' }}>
            Start Step 01 Today — It Takes 5 Minutes →
          </Link>
        </div>
      </div>
    </section>
  )
}
*/


// ─────────────────────────────────────────────────────────────────────────────
// components/home/CtaBanner.tsx
// The last thing a visitor sees before the footer.
// Revenue: Full-width urgency + the lead magnet (Project Brief)
// ─────────────────────────────────────────────────────────────────────────────

/*
import Link from 'next/link'

export default function CtaBanner() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: 'var(--gallery-cream)' }}
    >
      {/* Background texture number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display select-none pointer-events-none"
        style={{
          fontSize: 'clamp(12rem, 25vw, 22rem)',
          color: 'var(--gallery-stone)',
          fontWeight: 300,
          lineHeight: 1,
          opacity: 0.6,
        }}
      >
        ED&C
      </div>

      <div className="container-luxury relative z-10">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4">Your Move</p>
          <h2
            className="font-display text-navy mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Your Dream Home Is
            Already Designed.
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}> We Just Need to Build It.</em>
          </h2>
          <p className="text-charcoal-light mb-10 max-w-lg" style={{ fontSize: '1.0625rem' }}>
            Join 400+ families who trusted us with the most important project of their lives.
            Your first consultation is free, your quote is fixed, and your timeline is guaranteed.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary" style={{ fontSize: '0.875rem', padding: '1rem 2.5rem' }}>
              Begin Your Project Brief — Free →
            </Link>
            <a href="tel:+923314222224" className="btn-ghost">
              Call Now: +92 331 4222224
            </a>
          </div>

          <p className="text-charcoal-muted text-xs mt-6 tracking-wide">
            Mon–Sat · 11:00 AM – 7:00 PM · Bahria Springs, Phase 7, Rawalpindi
          </p>
        </div>
      </div>
    </section>
  )
}
*/
