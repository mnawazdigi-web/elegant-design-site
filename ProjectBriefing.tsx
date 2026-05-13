'use client'
// app/contact/page.tsx → components/contact/ProjectBriefing.tsx
// ─────────────────────────────────────────────────────────────────────────────
// THE LEAD ENGINE — Multi-Step Project Briefing
// This is NOT a contact form. It is a high-end consultation experience.
//
// Philosophy: The form itself communicates premium positioning.
// Each step feels like a private banker asking the right questions.
// By the time they submit, they feel QUALIFIED, not processed.
//
// Revenue logic:
// - Step 1: Service intent (segments leads by type)
// - Step 2: Project scope (size + location = deal qualification)
// - Step 3: Timeline + budget comfort (soft qualification signal)
// - Step 4: Personal details (name + WhatsApp — primary contact channel)
// - Step 5: Confirmation (social proof + what happens next)
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react'
import Link from 'next/link'

// ── TYPES ──────────────────────────────────────────────────────────────────
interface BriefData {
  // Step 1
  services: string[]
  // Step 2
  plotSize: string
  plotLocation: string
  projectType: string
  // Step 3
  timeline: string
  budgetRange: string
  // Step 4
  name: string
  phone: string
  email: string
  message: string
  // Meta
  heardFrom: string
}

const INITIAL_DATA: BriefData = {
  services: [],
  plotSize: '',
  plotLocation: '',
  projectType: '',
  timeline: '',
  budgetRange: '',
  name: '',
  phone: '',
  email: '',
  message: '',
  heardFrom: '',
}

// ── STEP DEFINITIONS ───────────────────────────────────────────────────────
const TOTAL_STEPS = 4

// ── SERVICE OPTIONS ────────────────────────────────────────────────────────
const SERVICE_OPTIONS = [
  { id: 'architecture', label: 'Architecture & Design', icon: '◈', description: 'Blueprint to 3D renders' },
  { id: 'interiors',    label: 'Interior Design',        icon: '◉', description: 'Furnishings, finishes, lifestyle' },
  { id: 'grey-structure', label: 'Grey Structure',       icon: '◎', description: 'Foundation to roof slab' },
  { id: 'finishing',    label: 'Finishing',               icon: '◇', description: 'Paint, tile, woodwork' },
  { id: 'renovation',   label: 'Home Renovation',         icon: '◌', description: 'Refresh & transform existing' },
  { id: 'furnishing',   label: 'Furnishing',              icon: '◑', description: 'Complete move-in ready' },
]

const PLOT_SIZES = ['5 Marla', '10 Marla', '1 Kanal', '2 Kanal', '2.5 Kanal+', 'Commercial']
const LOCATIONS  = ['Bahria Town Phase 7', 'Bahria Town Phase 8', 'Bahria Town Phase 2 (Isb)', 'DHA Islamabad', 'DHA Rawalpindi', 'Islamabad (Other)', 'Rawalpindi (Other)', 'Other City']
const TIMELINES  = ['I\'m ready to start now', 'Within 3 months', '3–6 months from now', '6–12 months from now', 'Planning stage — 12+ months']
const BUDGETS    = ['Under PKR 1 Cr', 'PKR 1–3 Cr', 'PKR 3–6 Cr', 'PKR 6–12 Cr', 'PKR 12 Cr+', 'Prefer to discuss in person']

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function ProjectBriefing() {
  const [step, setStep]         = useState(1)
  const [data, setData]         = useState<BriefData>(INITIAL_DATA)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Progress percentage
  const progress = ((step - 1) / TOTAL_STEPS) * 100

  // Toggle service selection (multi-select)
  const toggleService = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter(s => s !== id)
        : [...prev.services, id],
    }))
  }, [])

  // Update field
  const setField = useCallback(<K extends keyof BriefData>(key: K, val: BriefData[K]) => {
    setData(prev => ({ ...prev, [key]: val }))
  }, [])

  // Navigation
  const canProceed = useCallback(() => {
    if (step === 1) return data.services.length > 0
    if (step === 2) return data.plotSize && data.plotLocation
    if (step === 3) return data.timeline && data.budgetRange
    if (step === 4) return data.name && data.phone
    return true
  }, [step, data])

  const nextStep = () => { if (canProceed()) setStep(s => Math.min(s + 1, TOTAL_STEPS + 1)) }
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  // Submit
  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      // Build WhatsApp message as primary lead channel
      const msg = encodeURIComponent(
        `*New Project Brief — Elegant Design*\n\n` +
        `*Name:* ${data.name}\n` +
        `*Phone:* ${data.phone}\n` +
        `*Services:* ${data.services.join(', ')}\n` +
        `*Plot Size:* ${data.plotSize}\n` +
        `*Location:* ${data.plotLocation}\n` +
        `*Timeline:* ${data.timeline}\n` +
        `*Budget:* ${data.budgetRange}\n` +
        (data.message ? `*Notes:* ${data.message}` : '')
      )

      // Open WhatsApp with pre-filled message
      window.open(`https://wa.me/923314222224?text=${msg}`, '_blank')

      // Also submit to your backend / form service here:
      // await fetch('/api/brief', { method: 'POST', body: JSON.stringify(data) })

      setSubmitted(true)
    } catch {
      // Graceful fallback
      alert('Brief submitted! Our team will contact you within 2 hours.')
    } finally {
      setSubmitting(false)
    }
  }

  // ── SUCCESS STATE ───────────────────────────────────────────────────────
  if (submitted) {
    return <SuccessState name={data.name} />
  }

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background: 'var(--gallery-white)' }}>
      <div className="container-luxury">
        <div className="max-w-2xl mx-auto">

          {/* ── Header ── */}
          <div className="mb-12">
            <p className="eyebrow mb-4">Free Consultation</p>
            <h1
              className="font-display text-navy"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', fontWeight: 400, lineHeight: 1.1 }}
            >
              Begin Your
              <em style={{ color: 'var(--gold)', fontStyle: 'italic', display: 'block' }}>
                Project Brief
              </em>
            </h1>
            <p className="text-charcoal-light mt-4">
              5 minutes. No salesman. Our senior architect reviews your brief and
              responds personally within 2 business hours.
            </p>
          </div>

          {/* ── Progress Bar ── */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-3">
              {/* Step labels */}
              {['Your Needs', 'Your Project', 'Your Timeline', 'About You'].map((label, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1"
                  style={{ opacity: step >= i + 1 ? 1 : 0.35 }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium"
                    style={{
                      background: step > i + 1 ? 'var(--gold)' : step === i + 1 ? 'var(--navy)' : 'var(--gallery-stone)',
                      color: step >= i + 1 ? 'white' : 'var(--charcoal-muted)',
                    }}
                  >
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span className="text-xs hidden sm:block" style={{ color: 'var(--charcoal-muted)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress line */}
            <div className="step-bar mt-2">
              <div className="step-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* ── Step Content ── */}
          <div
            className="border p-8 md:p-10"
            style={{ borderColor: 'var(--gallery-stone)', background: 'white' }}
          >
            {step === 1 && <Step1 data={data} toggleService={toggleService} />}
            {step === 2 && <Step2 data={data} setField={setField} />}
            {step === 3 && <Step3 data={data} setField={setField} />}
            {step === 4 && <Step4 data={data} setField={setField} />}

            {/* ── Navigation ── */}
            <div className="flex justify-between items-center mt-10 pt-8 border-t" style={{ borderColor: 'var(--gallery-stone)' }}>
              {step > 1 ? (
                <button
                  onClick={prevStep}
                  className="text-sm font-medium flex items-center gap-2"
                  style={{ color: 'var(--charcoal-muted)' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>
              ) : (
                <div />
              )}

              {step < TOTAL_STEPS ? (
                <button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="btn-primary"
                  style={{
                    opacity: canProceed() ? 1 : 0.4,
                    cursor: canProceed() ? 'pointer' : 'not-allowed',
                  }}
                >
                  Continue
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed() || submitting}
                  className="btn-primary"
                  style={{
                    background: 'var(--gold)',
                    borderColor: 'var(--gold)',
                    color: 'var(--navy)',
                    opacity: canProceed() ? 1 : 0.4,
                  }}
                >
                  {submitting ? 'Submitting...' : 'Submit My Brief →'}
                </button>
              )}
            </div>
          </div>

          {/* Trust signals below form */}
          <div className="grid grid-cols-3 gap-6 mt-8 text-center">
            {[
              { icon: '🔒', text: 'Private & Confidential' },
              { icon: '⚡', text: '2-Hour Response' },
              { icon: '✓',  text: 'Zero Obligation' },
            ].map((t, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="text-2xl">{t.icon}</span>
                <span className="text-xs font-medium" style={{ color: 'var(--charcoal-muted)' }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 1: Your Needs — What services do you require?
// Psychology: Multi-select feels collaborative, not limiting
// ─────────────────────────────────────────────────────────────────────────────
function Step1({ data, toggleService }: {
  data: BriefData
  toggleService: (id: string) => void
}) {
  return (
    <div>
      <h2 className="font-display text-navy mb-2" style={{ fontSize: '1.75rem', fontWeight: 400 }}>
        What are you looking to build?
      </h2>
      <p className="text-charcoal-muted text-sm mb-8">
        Select all that apply. Most clients choose 2–3 services.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SERVICE_OPTIONS.map(opt => {
          const selected = data.services.includes(opt.id)
          return (
            <button
              key={opt.id}
              onClick={() => toggleService(opt.id)}
              className="flex items-start gap-4 p-4 border text-left transition-all duration-200"
              style={{
                borderColor: selected ? 'var(--navy)' : 'var(--gallery-stone)',
                background: selected ? 'rgba(27,42,74,0.04)' : 'transparent',
                outline: selected ? '2px solid var(--navy)' : 'none',
                outlineOffset: '-1px',
              }}
            >
              <span className="text-2xl mt-0.5 shrink-0" style={{ color: selected ? 'var(--navy)' : 'var(--charcoal-muted)' }}>
                {opt.icon}
              </span>
              <div>
                <p className="font-medium text-sm" style={{ color: 'var(--navy)' }}>{opt.label}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--charcoal-muted)' }}>{opt.description}</p>
              </div>
              {selected && (
                <svg className="ml-auto shrink-0 mt-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          )
        })}
      </div>

      {data.services.length > 0 && (
        <p className="mt-4 text-xs" style={{ color: 'var(--gold)' }}>
          ✓ {data.services.length} service{data.services.length > 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 2: Your Project — Plot size + location
// Psychology: "Your project" framing = ownership. They're already building it.
// ─────────────────────────────────────────────────────────────────────────────
function Step2({ data, setField }: {
  data: BriefData
  setField: <K extends keyof BriefData>(k: K, v: BriefData[K]) => void
}) {
  return (
    <div>
      <h2 className="font-display text-navy mb-2" style={{ fontSize: '1.75rem', fontWeight: 400 }}>
        Tell us about your project
      </h2>
      <p className="text-charcoal-muted text-sm mb-8">
        The more context you give, the more specific our consultation will be.
      </p>

      {/* Plot Size */}
      <div className="mb-8">
        <label className="eyebrow block mb-4" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
          Plot / Property Size
        </label>
        <div className="grid grid-cols-3 gap-2">
          {PLOT_SIZES.map(size => (
            <button
              key={size}
              onClick={() => setField('plotSize', size)}
              className="py-3 px-4 border text-sm font-medium transition-all duration-200"
              style={{
                borderColor: data.plotSize === size ? 'var(--navy)' : 'var(--gallery-stone)',
                background: data.plotSize === size ? 'var(--navy)' : 'transparent',
                color: data.plotSize === size ? 'white' : 'var(--charcoal)',
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="mb-8">
        <label className="eyebrow block mb-4" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
          Plot Location / Society
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {LOCATIONS.map(loc => (
            <button
              key={loc}
              onClick={() => setField('plotLocation', loc)}
              className="py-3 px-4 border text-sm text-left transition-all duration-200"
              style={{
                borderColor: data.plotLocation === loc ? 'var(--navy)' : 'var(--gallery-stone)',
                background: data.plotLocation === loc ? 'rgba(27,42,74,0.06)' : 'transparent',
                color: data.plotLocation === loc ? 'var(--navy)' : 'var(--charcoal-light)',
                fontWeight: data.plotLocation === loc ? 500 : 400,
              }}
            >
              {loc}
              {data.plotLocation === loc && <span className="float-right" style={{ color: 'var(--gold)' }}>✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Additional notes */}
      <div>
        <label className="eyebrow block mb-3" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
          Anything specific about your plot or vision? (Optional)
        </label>
        <textarea
          className="input-luxury resize-none"
          rows={3}
          placeholder="e.g. Corner plot, facing park, I want 5 bedrooms, my inspiration is..."
          value={data.message}
          onChange={e => setField('message', e.target.value)}
        />
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3: Your Timeline & Budget
// Psychology: Budget question framed as "comfort range" = softer, less confrontational
// Revenue: This qualifies the lead's intent and ticket size
// ─────────────────────────────────────────────────────────────────────────────
function Step3({ data, setField }: {
  data: BriefData
  setField: <K extends keyof BriefData>(k: K, v: BriefData[K]) => void
}) {
  return (
    <div>
      <h2 className="font-display text-navy mb-2" style={{ fontSize: '1.75rem', fontWeight: 400 }}>
        When do you want to start?
      </h2>
      <p className="text-charcoal-muted text-sm mb-8">
        There's no wrong answer — we serve clients at every stage of planning.
      </p>

      {/* Timeline */}
      <div className="mb-10">
        <label className="eyebrow block mb-4" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
          Preferred Start Timeline
        </label>
        <div className="space-y-2">
          {TIMELINES.map(t => (
            <button
              key={t}
              onClick={() => setField('timeline', t)}
              className="w-full py-3.5 px-5 border text-sm text-left transition-all duration-200 flex items-center justify-between"
              style={{
                borderColor: data.timeline === t ? 'var(--navy)' : 'var(--gallery-stone)',
                background: data.timeline === t ? 'rgba(27,42,74,0.05)' : 'transparent',
                color: data.timeline === t ? 'var(--navy)' : 'var(--charcoal-light)',
                fontWeight: data.timeline === t ? 500 : 400,
              }}
            >
              {t}
              {data.timeline === t && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <label className="eyebrow block mb-4" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
          Budget Comfort Range
          <span className="ml-2 normal-case" style={{ letterSpacing: 0, fontStyle: 'italic', fontWeight: 400 }}>
            — All ranges are welcome. This helps us tailor our proposal.
          </span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {BUDGETS.map(b => (
            <button
              key={b}
              onClick={() => setField('budgetRange', b)}
              className="py-3 px-4 border text-sm text-left transition-all duration-200"
              style={{
                borderColor: data.budgetRange === b ? 'var(--gold)' : 'var(--gallery-stone)',
                background: data.budgetRange === b ? 'var(--gold-pale)' : 'transparent',
                color: data.budgetRange === b ? 'var(--navy)' : 'var(--charcoal-light)',
                fontWeight: data.budgetRange === b ? 500 : 400,
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 4: About You — Name + WhatsApp (primary lead capture)
// Psychology: Last step. They've invested 4 steps. Friction here is minimal.
// Revenue: WhatsApp is the #1 conversion channel in Pakistan. Capture it first.
// ─────────────────────────────────────────────────────────────────────────────
function Step4({ data, setField }: {
  data: BriefData
  setField: <K extends keyof BriefData>(k: K, v: BriefData[K]) => void
}) {
  return (
    <div>
      <h2 className="font-display text-navy mb-2" style={{ fontSize: '1.75rem', fontWeight: 400 }}>
        Almost done — introduce yourself
      </h2>
      <p className="text-charcoal-muted text-sm mb-8">
        Our senior architect will review your brief and respond personally.
        No call centres. No junior sales reps.
      </p>

      <div className="space-y-5">
        {/* Name */}
        <div>
          <label className="eyebrow block mb-2" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
            Your Full Name *
          </label>
          <input
            type="text"
            className="input-luxury"
            placeholder="e.g. Waqas Ahmed"
            value={data.name}
            onChange={e => setField('name', e.target.value)}
          />
        </div>

        {/* WhatsApp — primary */}
        <div>
          <label className="eyebrow block mb-2" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
            WhatsApp Number * — We'll confirm your brief here
          </label>
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: 'var(--charcoal-muted)' }}
            >
              +92
            </span>
            <input
              type="tel"
              className="input-luxury"
              style={{ paddingLeft: '2.75rem' }}
              placeholder="331 4222224"
              value={data.phone}
              onChange={e => setField('phone', e.target.value)}
            />
          </div>
        </div>

        {/* Email — optional */}
        <div>
          <label className="eyebrow block mb-2" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
            Email Address (Optional) — for your proposal PDF
          </label>
          <input
            type="email"
            className="input-luxury"
            placeholder="your@email.com"
            value={data.email}
            onChange={e => setField('email', e.target.value)}
          />
        </div>

        {/* How did you hear */}
        <div>
          <label className="eyebrow block mb-2" style={{ color: 'var(--charcoal-muted)', fontSize: '0.65rem' }}>
            How did you find us? (Helps us improve)
          </label>
          <select
            className="input-luxury"
            value={data.heardFrom}
            onChange={e => setField('heardFrom', e.target.value)}
          >
            <option value="">Select one</option>
            <option>Google Search</option>
            <option>Facebook / Instagram</option>
            <option>A Friend or Family Member</option>
            <option>Drove past our office</option>
            <option>Saw a project we completed</option>
            <option>YouTube</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      {/* Privacy note */}
      <p className="text-xs mt-6" style={{ color: 'var(--charcoal-muted)' }}>
        🔒 Your details are private and only shared with our senior architecture team.
        We never sell or share your data. By submitting, you agree to be contacted
        by Elegant Design & Construction via WhatsApp or phone.
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SUCCESS STATE — Confirmation screen
// Revenue: Continues the engagement. Gives next steps. Links to portfolio.
// ─────────────────────────────────────────────────────────────────────────────
function SuccessState({ name }: { name: string }) {
  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background: 'var(--gallery-white)' }}>
      <div className="container-luxury">
        <div className="max-w-2xl mx-auto text-center">

          {/* Check mark */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: 'var(--gold-pale)', border: '2px solid var(--gold)' }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <p className="eyebrow mb-4" style={{ color: 'var(--gold)' }}>Brief Received</p>
          <h1 className="font-display text-navy mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 400 }}>
            {name}, your legacy<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>begins today.</em>
          </h1>

          <p className="text-charcoal-light max-w-lg mx-auto mb-10" style={{ fontSize: '1.0625rem' }}>
            Your Project Brief has been sent directly to our senior architecture team.
            A dedicated consultant will contact you on WhatsApp within{' '}
            <strong style={{ color: 'var(--navy)' }}>2 business hours</strong> to
            schedule your private consultation.
          </p>

          {/* What happens next */}
          <div
            className="border p-8 mb-10 text-left"
            style={{ borderColor: 'var(--gallery-stone)', background: 'white' }}
          >
            <p className="eyebrow mb-6" style={{ color: 'var(--charcoal-muted)' }}>What Happens Next</p>
            {[
              { step: '1', title: 'WhatsApp Confirmation', desc: 'You\'ll receive a confirmation message from our team within 2 hours.' },
              { step: '2', title: 'Consultation Booking', desc: 'We\'ll schedule a private consultation at our Bahria Springs office or on your plot.' },
              { step: '3', title: 'Your Proposal', desc: 'Within 5 days of consultation, you receive a detailed proposal with 3D concept and fixed pricing.' },
            ].map(item => (
              <div key={item.step} className="flex gap-5 mb-6 last:mb-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shrink-0 mt-0.5"
                  style={{ background: 'var(--navy)', color: 'white' }}
                >
                  {item.step}
                </div>
                <div>
                  <p className="font-medium text-navy text-sm">{item.title}</p>
                  <p className="text-charcoal-muted text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* While you wait */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="btn-primary">
              Explore Our Portfolio →
            </Link>
            <a
              href="https://wa.me/923314222224"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ borderColor: '#25D366', color: '#25D366' }}
            >
              WhatsApp Us Directly
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
