# Missing Content & Confirmation Checklist

This file tracks placeholder areas where honest defaults are currently shown so nothing unverified goes live. Replace each item once you confirm or supply the assets.

## 1. Confirm Paid Client Work vs. Concept Status (`src/data/projects.ts`)
Please verify the badge (`Client work`, `Concept`, or `Audit`) on every portfolio item in `src/data/projects.ts`:
- Confirm paid client vs concept status for **GripJoy**, **Raediance By Rae**, **Rumbiro**, **Velvet Lip & Skin Care**, **Print, Books & Merch Store**, **X-Parts Auto Accessories**, **Dietollemode Custom Gifts**, **FreshMills.in Organic Pantry**, **Mistertee.fr Custom Apparel**, **Streetwear Apparel Redesign**, **Fine Jewelry Storefront**, **Beauty & Cosmetics Redesign**, **Gold & Ring Jewelry Concept**, **Impact Venture Editorial Study**, and **Life Brand Thermal Gear Audit**.

## 2. Blurred Shopify Analytics & Sales Screenshots (`src/pages/Home.tsx` & `src/data/cloudinary_assets.ts`)
- Section 6 of the Homepage (`Proof`) includes a placeholder panel (`Add verified Shopify analytics screenshots here`) instead of fabricated revenue metrics.
- Upload blurred Shopify Admin / GA4 dashboard screenshots (store name and private customer data hidden) to Cloudinary and add them to `salesProofsData` in `src/data/cloudinary_assets.ts`.

## 3. Confirm Instagram & Calendly Links (`src/data/creator_profiles.ts`)
- `OWNER_CONTACT.instagramUrl` is currently set to `https://www.instagram.com/whizwaydigit`. Confirm or update your exact Instagram URL in `src/data/creator_profiles.ts` and `src/components/Footer.tsx`.
- `OWNER_CONTACT.calendlyUrl` is currently set to `https://calendly.com/bojesomosamson/30min`. Confirm this URL opens your active booking calendar, or update `calendlyUrl` in `src/data/creator_profiles.ts`.

## 4. Starting Package Prices vs. "Get a quote" (`src/pages/Services.tsx` & `src/data/services.ts`)
- `/services` currently displays `Get a quote` on all 7 Shopify stages instead of inconsistent legacy dollar ranges.
- If you want fixed starting prices shown (for example, Store Audit or Full Shopify Build), update the `priceLabel` field per stage in `src/data/services.ts`.

## 5. External Profile Consistency
- Ensure your updated wording — **390+** Shopify Projects Delivered and **7+ years** of Shopify experience — matches across Contra, Upwork, LinkedIn, Behance, Instagram, and X (`https://whizwaydigit.com`).
