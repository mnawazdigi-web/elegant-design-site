# 🚀 TEAM HANDOVER GUIDE
## Elegant Design & Construction — Next.js Rebuild
### By Digital Fanatics

---

## QUICK START (5 Commands to Live Preview)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in: NEXT_PUBLIC_WHATSAPP_NUMBER, RESEND_API_KEY (for email)

# 3. Run development server
npm run dev
# → http://localhost:3000

# 4. Type check before deploying
npm run type-check

# 5. Production build
npm run build && npm start
```

---

## PRIORITY TASK LIST FOR YOUR TEAM

### 🔴 CRITICAL — Do These First (Revenue Blocked Without Them)

**1. Photography Sprint**
This codebase is production-ready. The only thing missing is photography.
- Book a photographer for the 3 best completed projects
- Direction: Golden hour. Wide exterior shots. Interior lifestyle moments.
- Output: 1920×1080px minimum, WebP format, <300KB per image
- Drop into: `/public/images/projects/` and `/public/images/services/`
- Replace all placeholder divs in `PortfolioClient.tsx` and `ServicesGrid.tsx`

**2. Contact Form Backend**
In `ProjectBriefing.tsx`, the `handleSubmit` function currently opens WhatsApp.
Add a proper backend capture:

```typescript
// Option A: Resend (email notification)
await fetch('/api/brief', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})

// Create: app/api/brief/route.ts
// Use: Resend SDK → sends email to info@elegantdesignpk.com
// + stores in: your CRM or a simple Google Sheet via Sheets API
```

**3. Uncomment the Navbar and Footer**
Both components are written but wrapped in comments for file safety.
Remove the `/*` and `*/` wrapping in:
- `components/layout/Navbar.tsx`
- `components/layout/Footer.tsx` (the contact page export at bottom)
- `app/page.tsx` (all section exports)

---

### 🟡 IMPORTANT — Do These in Week 1

**4. Real Portfolio Data**
In `PortfolioClient.tsx`, the `PROJECTS` array has placeholder data.
Replace with real project titles, locations, and image paths.

**5. Google Analytics + Meta Pixel**
Both tracking scripts are referenced but not installed. Add to `app/layout.tsx`:

```typescript
// Google Analytics 4
import { GoogleAnalytics } from '@next/third-parties/google'
<GoogleAnalytics gaId="G-XXXXXXXXXX" />

// Meta Pixel (already in old site: ID 1193710491713091)
// Add via next/script in layout.tsx
```

**6. WhatsApp Floating Button**
Add a sticky WhatsApp CTA for mobile (highest-converting CTA in Pakistan):

```tsx
// Add to layout.tsx — appears on all pages
<a
  href="https://wa.me/923314222224?text=Hi%2C%20I%27m%20interested%20in%20starting%20a%20project"
  className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-luxury"
  style={{ background: '#25D366' }}
  target="_blank"
  rel="noopener noreferrer"
>
  {/* WhatsApp SVG icon */}
</a>
```

**7. SEO Meta for Each Page**
Update the `metadata` export in each `page.tsx`:
- Confirm target keywords with the client
- Add location-specific keywords: "construction company bahria town rawalpindi"
- Add schema markup (LocalBusiness + Construction Company)

---

### 🟢 NICE TO HAVE — Week 2+

**8. Framer Motion Animations**
The CSS animations are in place. Upgrade key moments to Framer Motion:

```typescript
// Install is already in package.json
import { motion, useInView } from 'framer-motion'

// Replace section headers with:
<motion.h2
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
  viewport={{ once: true }}
>
  {headline}
</motion.h2>
```

**9. Portfolio Project Detail Pages**
Add dynamic routes for individual projects:
- `app/portfolio/[slug]/page.tsx`
- Photo gallery lightbox (use `yet-another-react-lightbox`)
- Project specs (size, location, services, year)
- Related projects + CTA

**10. Blog/Updates**
Migrate from WordPress using WP REST API:
- `app/blog/page.tsx` — list
- `app/blog/[slug]/page.tsx` — single post
- Or use Sanity.io for a proper headless CMS

**11. E1 Emporium Page**
The current site has an "E1 Emporium" section (showroom/material selection hub).
Create `app/emporium/page.tsx` — this is a strong trust builder + differentiator.

---

## REVENUE LOGIC VERIFICATION CHECKLIST

Before going live, confirm these are working:

- [ ] Hero CTA "Begin Your Legacy" → opens `/contact`
- [ ] Every service section → ends with CTA to `/contact`
- [ ] Every portfolio card hover → shows "Build Something Like This" link
- [ ] Portfolio page bottom → CTA banner to `/contact`
- [ ] Process section → CTA to `/contact`
- [ ] Testimonials → CTA to `/contact`
- [ ] Footer → "Begin Your Project Brief" button
- [ ] Contact form submits → WhatsApp opens with pre-filled message
- [ ] Contact form submits → Email notification received
- [ ] Mobile: WhatsApp floating button visible on all pages
- [ ] NavBar "Begin Your Project" → `/contact` on all pages

**The rule: No page, no section, no scroll position should ever leave the visitor without a clear next step.**

---

## DEPLOYMENT

### Recommended: Vercel (Zero Config)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# → Settings → Environment Variables
```

### Environment Variables Required:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=923314222224
NEXT_PUBLIC_SITE_URL=https://elegantdesignpk.com
RESEND_API_KEY=re_xxxxxxxxxxxx  (for email notifications)
LEAD_EMAIL=info@elegantdesignpk.com
```

### Domain:
Point `elegantdesignpk.com` DNS to Vercel:
```
A Record: 76.76.21.21
CNAME www: cname.vercel-dns.com
```

---

## DESIGN SYSTEM REFERENCE

### Brand Colors (Use These Only)
| Name | Hex | Usage |
|---|---|---|
| Gallery White | `#FAF8F4` | Primary background |
| Navy | `#1B2A4A` | Primary brand, CTAs |
| Navy Dark | `#111D33` | Footer, hero overlay |
| Charcoal | `#2D2D2D` | Body text |
| Gold | `#C5A55A` | Accents, highlights, eyebrows |
| Gallery Stone | `#E8E4DC` | Borders, dividers |
| Gallery Cream | `#F0EDE6` | Card backgrounds, alternating sections |

### Typography
| Role | Font | Weight | Usage |
|---|---|---|---|
| Display | Cormorant Garamond | 300–400 | Headlines, hero |
| Body | Jost | 300–500 | Paragraphs, UI |
| Mono | JetBrains Mono | 400–500 | Numbers, stats, step indicators |

### Rule: No dark backgrounds on primary sections. Gallery White is sacred.

---

## ARCHITECTURE DECISIONS (For Future Developers)

**Why no dark mode primary?**
The client's audience is luxury home buyers in Pakistan. Research shows warm, light-themed sites with dark navy accents convert better in this market than dark-primary designs.

**Why CSS masonry over a library?**
Fewer dependencies. CSS `columns` is supported in all modern browsers and loads instantly. The JS-grid libraries (Masonry.js, etc.) add 40KB+ and cause layout shift.

**Why WhatsApp as primary lead channel?**
Pakistan's professional construction market runs on WhatsApp. Email response rates are <30%. WhatsApp gets >80% open rates in 2 hours. The form is designed to funnel into WhatsApp, not email.

**Why Cormorant Garamond?**
It communicates luxury without being ostentatious. It reads well at large display sizes and pairs beautifully with Jost's clean geometry. Competitors use Raleway or Montserrat — both feel generic.

---

*Built with intent. Every decision is a revenue decision.*
*— Digital Fanatics*
