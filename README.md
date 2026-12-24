# 🏛️ Nova Auditorium - Event Venue Website

A modern, responsive event venue booking website built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. Designed to showcase Nova Auditorium - a premier event space in Kozhikode, Kerala.

## 🌟 Features (Phase 1)

✅ Responsive hero section with CTAs  
✅ Event type showcase (9 categories)  
✅ Amenities section with icons  
✅ Gallery page  
✅ Events calendar  
✅ Floor plan viewer  
✅ Contact page with form  
✅ About & Services pages  
✅ Mobile responsive design  
✅ Cloudflare Pages ready

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## 📁 Project Structure

```
app/
├── page.tsx              # Homepage
├── about/page.tsx        # About page
├── services/page.tsx     # Services
├── gallery/page.tsx      # Gallery
├── events/page.tsx       # Events
├── floor-plan/page.tsx   # Floor plan
├── contact/page.tsx      # Contact
└── layout.tsx            # Root layout

components/
├── Header.tsx            # Navigation
├── Footer.tsx            # Footer
├── PageIntro.tsx         # Page title and intro
├── SeatPlanner.tsx       # Guest slider and 500-seat drawing
├── PhotoViewer.tsx       # Gallery photo viewer
├── EnquiryForm.tsx       # Pre-fills the form from the link
└── ContactForm.tsx       # Enquiry form (opens WhatsApp)

lib/
└── site.ts               # Phone numbers, address and venue facts
```

## 🎨 Tech Stack

- **Next.js 16+** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **Cloudflare Pages** - Hosting

## 🌐 Deploy to Cloudflare Pages

Connect this repository in Cloudflare (Workers & Pages) with these settings:

- Framework preset: Next.js (Static HTML Export)
- Build command: `npx next build`
- Build directory: `out`

Cloudflare rebuilds the site each time the production branch is pushed.

## ✅ Phase 1 Status

All Phase 1 tasks completed:

- ✅ Project setup with Next.js + Tailwind
- ✅ Folder structure & components
- ✅ All pages created & functional
- ✅ Responsive design verified
- ✅ Static export configured
- ✅ Build passes without errors

## 📋 Phase 2 (Coming Soon)

- Backend API integration
- Database setup
- Email notifications
- Booking system

## 📞 Contact

Phone: +91 95440 05916, +91 96054 01313

---

**Status**: Ready for Deployment  
**Last Updated**: March 29, 2026
