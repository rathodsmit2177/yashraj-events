# Yashraj Events — Decoration Website

Website + admin panel for **Yashraj Events**, a decoration business for weddings, engagements, haldi/mehendi, birthdays, baby showers, anniversaries and housewarmings.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · MongoDB (Mongoose) · JWT admin auth (jose)
**Theme:** Royal maroon & gold · Playfair Display + Poppins

---

## Features

### Website (customer side)
| Page | What it has |
|---|---|
| `/` Home | Hero slider, stats, about, services, themes, 4-step process, packages, gallery preview, testimonials, CTA |
| `/services` + `/services/[slug]` | 8 decoration services, each with details, "what's included", starting price, related themes, photos |
| `/themes` | Royal Rajasthani, Traditional Gujarati, Floral, Pastel, Marigold, Boho, kids' themes |
| `/packages` | Silver / Gold / Royal packages, add-ons, FAQs |
| `/gallery` | Filter by event type + lightbox (keyboard arrows / Esc) |
| `/about` | Story, stats, "why choose us" |
| `/contact` | **Quote form** with live **date availability check**, WhatsApp fallback, contact cards, map |

Also: floating WhatsApp button, mobile menu, SEO metadata, `sitemap.xml`, `robots.txt`, 404 page, honeypot spam protection.

### Admin panel (`/admin`)
- **Login** with email + password from `.env` (JWT in an httpOnly cookie, protected by middleware)
- **Dashboard:** new enquiries, upcoming bookings, booked value, balance to collect, next 7 days' events
- **Enquiries:** filter by status (New → Contacted → Quote sent → Confirmed → Completed / Lost), call/WhatsApp the client in one click, save quoted amount and notes, **convert an enquiry into a booking**
- **Booking calendar:** month view, add bookings, track advance and balance, mark completed/cancelled. Booked dates show as unavailable on the website quote form.

---

## Setup

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
```

### `.env.local`
| Variable | What to put |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Admin login |
| `ADMIN_JWT_SECRET` | Any long random string (32+ chars) — e.g. `openssl rand -base64 48` |
| `NEXT_PUBLIC_SITE_URL` | Your live URL (for sitemap/SEO) |
| `MAX_EVENTS_PER_DAY` | How many events your team can do on one date (default 2) |

Admin panel: http://localhost:3000/admin

---

## Customise content

All text, prices and images are in **`src/data/site.ts`**:
- `siteConfig` — phone, WhatsApp number, email, address, social links, Google Maps embed URL, stats
- `services`, `themes`, `packages`, `gallery`, `heroSlides`, `testimonials`

**Photos:** put images in `public/images/...` and set e.g. `image: "/images/gallery/wedding-1.jpg"`.
Any item with an empty `image` shows a maroon & gold placeholder, so the site looks complete before you add photos.
For Cloudinary images, the host is already allowed in `next.config.ts`.

> ⚠️ `testimonials` contains **sample placeholders**. Replace them with real client reviews before going live.

Lines marked `TODO` are things to fill in (phone, email, address, real numbers).

---

## Folder structure

```
src/
  app/
    (site)/            public website pages (with Navbar + Footer)
    admin/login/       admin login
    admin/(panel)/     dashboard, enquiries, bookings (with sidebar)
    api/
      enquiries/       POST quote form
      availability/    GET ?date=YYYY-MM-DD
      admin/...        login, logout, enquiries/[id], bookings, bookings/[id]
    sitemap.ts, robots.ts, not-found.tsx
  components/          UI components (+ admin/)
  data/site.ts         all website content
  lib/                 db, auth, utils, serialize
  models/              Enquiry, Booking (Mongoose)
  middleware.ts        protects /admin and /api/admin
```

---

## Deploy (Vercel)
1. Push to GitHub → import in Vercel
2. Add the same env variables in Vercel → Settings → Environment Variables
3. In MongoDB Atlas → Network Access, allow `0.0.0.0/0` (Vercel IPs change)

---

## Next ideas (Phase 2)
- Email/WhatsApp notification to the owner on each new enquiry (Resend / Nodemailer)
- Admin CRUD for gallery, services and themes with Cloudinary upload (move data from `site.ts` to MongoDB)
- Quotation PDF generator
- Razorpay advance payment
- Gujarati / English language toggle
- Blog for SEO ("Haldi decor ideas", "Birthday decor at home")
