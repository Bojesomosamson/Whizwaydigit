# WhizwayDigit Website Owner Guide

Quick reference for updating content, publishing scheduled blog drafts, and handling incoming store audit leads.

## 1. Publishing the 12 Mon / Wed / Fri Blog Drafts
1. Open `/blog` on your website.
2. Under the view switcher at the top, click **Mon / Wed / Fri Draft Calendar** to see all 12 drafted articles scheduled across Weeks 1–4.
3. Click **Edit** on any draft to tweak the title, quick answer, 3 "In short" bullets, sections, or FAQs, or click **Publish** to make it live immediately in the main Published view.
4. Click **New post or draft** anytime to add another article or save a future draft.
   - Note: Articles created/edited in the browser are saved in `localStorage` (`whizwaydigit_blog_posts_v9`), while the default seed posts and drafts live in `src/services/blogStorage.ts`. To make newly published articles permanent across all visitors and included in search sitemaps, also move or mark `status: 'published'` in `src/services/blogStorage.ts` and add the `/blog/<slug>` URL to `public/sitemap.xml`.

## 2. Managing Audit Requests & Leads (`/book`)
- When a visitor submits the form on `/book`, `POST /api/audit-request` validates their inputs, discards honeypot bot submissions, and stores the lead in `data/audit-leads.json` on the server.
- Visitors are redirected to `/thank-you` with one-click buttons to send the pre-filled details straight to your **WhatsApp** (`+2348115288446`) or **Email** (`info@whizwaydigit.com`).
- To fetch saved server leads via API (`GET /api/audit-requests`), set `ADMIN_API_KEY` in your server environment / Secrets panel and send it in the `Authorization: Bearer <your-key>` header.

## 3. Where to Edit Core Website Content
- **Portfolio Projects (`Client work` / `Concept` / `Audit`)**: `src/data/projects.ts`
- **Services (All 7 Shopify Stages & Pricing Labels)**: `src/data/services.ts` and `src/pages/Services.tsx`
- **Contact Info, Booking Link & Social Links**: `src/data/creator_profiles.ts` (`OWNER_CONTACT`, `FREELANCE_PLATFORMS`, `SOCIAL_PROFILES`)
- **Images, Storefront Snapshots & Video Testimonials**: `src/data/cloudinary_assets.ts`
- **Blog Posts & 12 Scheduled Drafts**: `src/services/blogStorage.ts`

## 4. SEO, AI Search & Confirmation Files
- `public/robots.txt`: Permits Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, and Applebot.
- `public/sitemap.xml`: Canonical URLs (`/` + `/work`, `/services`, `/reviews`, `/about`, `/blog`, `/book`, and published blog URLs).
- `public/llms.txt`: Clean summary of WhizwayDigit and Samson Bojesomo for AI search engines.
- `MISSING-CONTENT.md`: Checklist of placeholder items (Contra project confirmations, blurred analytics screenshots, logo/quote permissions, Calendly URL, and optional starting prices).
