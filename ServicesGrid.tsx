'use client'
// components/services/ServicesGrid.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Alternating layout: odd services = text left / accent right
//                     even services = accent left / text right
// Revenue: Each service card is a self-contained sales argument.
//          Ends with its own CTA. No dead ends.
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { type SERVICES } from '@/app/services/page'

interface Props {
  services: typeof SERVICES
}

export default function ServicesGrid({ services }: Props) {
  return (
    <section style={{ background: 'var(--gallery-white)' }}>
      {services.map((service, i) => {
        const isEven = i % 2 === 1

        return (
          <div
            key={service.id}
            id={service.id}
            className="border-b"
            style={{ borderColor: 'var(--gallery-stone)' }}
          >
            <div className="container-luxury">
              <div
                className={`grid lg:grid-cols-2 gap-0 ${isEven ? 'lg:flex-row-reverse' : ''}`}
                style={{ minHeight: '520px' }}
              >

                {/* ── Text Column ── */}
                <div
                  className={`flex flex-col justify-center py-16 lg:py-20 ${isEven ? 'lg:order-2 lg:pl-0 lg:pr-16' : 'lg:pr-16'}`}
                >
                  {/* Eyebrow */}
                  <div className="flex items-center gap-4 mb-6">
                    <span
                      className="font-mono text-xs tracking-wider"
                      style={{ color: 'var(--charcoal-muted)' }}
                    >
                      {service.number}
                    </span>
                    <span
                      className="h-px flex-1 max-w-[48px]"
                      style={{ background: 'var(--gallery-stone)' }}
                    />
                    <span className="eyebrow" style={{ color: service.accent }}>
                      {service.featureLabel}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="text-4xl mb-4" style={{ color: service.accent }}>
                    {service.icon}
                  </div>

                  {/* Headline */}
                  <h2
                    className="font-display text-navy mb-3"
                    style={{
                      fontSize: 'clamp(1.875rem, 3vw, 2.625rem)',
                      fontWeight: 400,
                      lineHeight: 1.15,
                    }}
                  >
                    {service.headline}
                  </h2>

                  {/* Subheadline */}
                  <p
                    className="font-display italic mb-5"
                    style={{ color: 'var(--charcoal-muted)', fontSize: '1.0625rem' }}
                  >
                    {service.subheadline}
                  </p>

                  {/* Body */}
                  <p className="text-charcoal-light leading-relaxed mb-6 text-sm max-w-lg">
                    {service.body}
                  </p>

                  {/* Outcomes list */}
                  <ul className="space-y-2.5 mb-8">
                    {service.outcomes.map((outcome, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span
                          className="shrink-0 w-4 h-4 rounded-full flex items-center justify-center mt-0.5"
                          style={{ background: 'var(--gold-pale)' }}
                        >
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="text-sm text-charcoal-light">{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Fear solved callout */}
                  <div
                    className="border-l-2 pl-4 mb-8 py-1"
                    style={{ borderColor: 'var(--gold)', background: 'var(--gold-pale)', padding: '0.75rem 1rem' }}
                  >
                    <p className="text-xs italic" style={{ color: 'var(--navy)' }}>
                      {service.fear}
                    </p>
                  </div>

                  {/* CTA */}
                  <Link href={service.href} className="btn-primary self-start">
                    {service.cta} →
                  </Link>
                </div>

                {/* ── Visual Column — placeholder for actual project photo ── */}
                <div
                  className={`relative min-h-[340px] lg:min-h-0 overflow-hidden ${isEven ? 'lg:order-1' : ''}`}
                  style={{
                    // In production: use next/image with real service photography
                    background: i % 3 === 0
                      ? 'linear-gradient(135deg, #E8E4DC 0%, #D3CFC6 100%)'
                      : i % 3 === 1
                        ? 'linear-gradient(135deg, #1B2A4A 0%, #243660 100%)'
                        : 'linear-gradient(135deg, #EDE0C4 0%, #D4BA7E 100%)',
                  }}
                >
                  {/* Decorative number watermark */}
                  <div
                    className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    <span
                      className="font-display"
                      style={{
                        fontSize: 'clamp(8rem, 18vw, 14rem)',
                        fontWeight: 300,
                        lineHeight: 1,
                        color: i % 3 === 1 ? 'rgba(255,255,255,0.06)' : 'rgba(27,42,74,0.06)',
                      }}
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* Service icon overlay */}
                  <div
                    className="absolute bottom-8 right-8 text-8xl select-none"
                    style={{
                      color: i % 3 === 1 ? 'rgba(197,165,90,0.2)' : 'rgba(27,42,74,0.12)',
                    }}
                  >
                    {service.icon}
                  </div>

                  {/*
                    TEAM NOTE: Replace the gradient divs above with real photos:

                    <Image
                      src={`/images/services/${service.id}-hero.jpg`}
                      alt={service.headline}
                      fill
                      sizes="50vw"
                      className="object-cover"
                    />

                    Photography direction for each:
                    architecture   → Shoot at golden hour, wide exterior of a completed villa
                    interiors      → Living room with natural light from floor-to-ceiling windows
                    grey-structure → Mid-construction shot, steel rebar exposed, site engineer present
                    finishing      → Macro of perfectly grouted herringbone tile or paint edge
                    renovation     → Before/after diptych or transition shot
                    furnishing     → Styled bedroom, linen crisp, art on wall, warm lamp light
                  */}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}


// ─────────────────────────────────────────────────────────────────────────────
// components/services/ServicesBanner.tsx
// Revenue: The services page dead-end is replaced with a concierge invitation.
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'

export function ServicesBanner() {
  return (
    <section
      className="section-pad"
      style={{ background: 'var(--navy)' }}
    >
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <p className="eyebrow mb-4" style={{ color: 'var(--gold)' }}>
              Not Sure Where to Start?
            </p>
            <h2
              className="font-display text-white"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400, lineHeight: 1.15 }}
            >
              Tell Us Your Vision.<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>
                We'll Tell You Which Services You Actually Need.
              </em>
            </h2>
            <p className="text-white/60 mt-5 max-w-lg">
              Most clients come to us knowing they want a beautiful home but unsure
              which services to combine. Our Project Brief takes 5 minutes and our
              team responds with a tailored recommendation — at no charge.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Primary CTA */}
            <Link
              href="/contact"
              className="btn-primary justify-center text-center"
              style={{ background: 'var(--gold)', borderColor: 'var(--gold)', color: 'var(--navy)', padding: '1.125rem 2rem' }}
            >
              Start My Free Project Brief →
            </Link>

            {/* Phone */}
            <a
              href="tel:+923314222224"
              className="btn-ghost justify-center text-center"
              style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            >
              Call Direct: +92 331 4222224
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923314222224?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20construction%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost justify-center text-center"
              style={{ borderColor: 'rgba(37,211,102,0.5)', color: '#25D366' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Consultation
            </a>

            <p className="text-white/30 text-xs text-center mt-2">
              Mon–Sat · 11:00 AM – 7:00 PM · Response within 2 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
