# LumoraLabs — Premium Digital Agency Website & Industry Demonstrations

A complete Next.js (App Router, TypeScript, Tailwind CSS v4, Lucide Icons) website for **LumoraLabs**, including three distinct, multi-page interactive concept demonstrations:

1. **Solvanta Energy** (`/demos/solvanta`) — Solar & electrical installation company (deep navy, white, controlled lime accent).
2. **Havenstone Realty** (`/demos/havenstone`) — Luxury real estate & property management platform (warm ivory, charcoal, muted gold).
3. **PureSpace Facilities** (`/demos/purespace`) — Commercial cleaning & facilities management company (crisp white, corporate navy, soft cool grey, subtle teal).

---

## 1. How to Run the Project

### Prerequisites
- Node.js 18.18+ (Node 20+ or 22+ recommended)
- npm

### Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

### Linting & Type Checking
```bash
npm run lint
npx tsc --noEmit
```

---

## 2. How to Edit Content

All agency and demonstration copy is organized cleanly inside `src/data/`:

| File | Contents |
| --- | --- |
| `src/data/agency.ts` | LumoraLabs services, industries, 4-step process, and trust pillars |
| `src/data/case-studies.ts` | All three 12-section concept case studies (`/portfolio/[slug]`) |
| `src/data/solvanta.ts` | Solvanta Energy services, sample installations, and sample testimonials |
| `src/data/havenstone.ts` | Havenstone Realty sample properties, advisor profiles, and sample testimonials |
| `src/data/purespace.ts` | PureSpace Facilities service lines, sectors served, process, and sample testimonials |

### Replacing the Founder Photograph & Biography
Open `src/app/(agency)/about/page.tsx` and:
1. Save the founder portrait to `public/images/agency/founder.jpg`.
2. Replace the placeholder box with a Next.js `<Image src="/images/agency/founder.jpg" ... />`.
3. Update the Founder's Note paragraph with the real biography.

### Replacing or Adding Images
All local photography lives inside `public/images/`:
- `public/images/agency/`
- `public/images/solvanta/`
- `public/images/havenstone/`
- `public/images/purespace/`

---

## 3. How to Change Contact Details

Update `src/config/site.ts` (or use environment variables):

```ts
export const siteConfig = {
  email: "officiallumoralabs@gmail.com",
  social: {
    instagram: { handle: "@lumoralabs", url: "https://instagram.com/lumoralabs", enabled: false },
    facebook: { handle: "lumoralabs", url: "https://facebook.com/lumoralabs", enabled: false },
    tiktok: { handle: "@officiallumoralabs", url: "https://tiktok.com/@officiallumoralabs", enabled: true },
  },
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};
```

### Configuring WhatsApp
Create a `.env.local` file in the project root:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=2348000000000
```
Enter digits only with country code (no `+`, spaces, or dashes). Until a real number is supplied, WhatsApp buttons honestly display a configuration notice instead of linking to a fabricated number.

---

## 4. How to Connect Forms to an Email Service

Every form validates inputs on the client. **By default (when no endpoint is configured), forms never falsely claim email delivery.** Instead, they show a transparent validation summary with a `mailto:` fallback and integration notice.

### Option A: Formspree (Fastest Setup)
1. Create a free form at [formspree.io](https://formspree.io).
2. Add your endpoint URL to `.env.local`:
   ```env
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Restart `npm run dev` or redeploy. Every form (`ContactForm`, `SolvantaQuoteForm`, `PropertyEnquiryForm`, `PureSpaceQuoteForm`) will POST JSON directly to your endpoint.

### Option B: Next.js API Route + Resend / Nodemailer
1. Create `src/app/api/enquiry/route.ts` to validate incoming JSON and forward it using Resend (`RESEND_API_KEY`) or SMTP.
2. Set:
   ```env
   NEXT_PUBLIC_FORM_ENDPOINT=/api/enquiry
   ```

---

## 5. How to Deploy the Project

### Vercel (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add environment variables in Project Settings:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (optional until ready)
   - `NEXT_PUBLIC_FORM_ENDPOINT` (optional until ready)
4. Click **Deploy**. Vercel automatically builds and serves `/sitemap.xml` and `/robots.txt`.

---

## Transparency Notice
- Solvanta Energy, Havenstone Realty, and PureSpace Facilities are **concept demonstrations** created by LumoraLabs to showcase industry capability.
- All property listings, sample testimonials, placeholder phone numbers, and example demo emails inside `/demos/*` are illustrative sample data.
