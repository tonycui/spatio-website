# Copilot Instructions for nextly-template

## Project Overview
- **Frameworks:** Next.js (App Router), Tailwind CSS
- **Purpose:** Landing page & marketing site template for startups/indie projects
- **Deployment:** Vercel recommended; see README for one-click deploy

## Key Architecture
- **Pages & Layouts:**
  - Main entry: `src/app/layout.tsx` (global layout)
  - Home page: `src/app/page.tsx`
- **Components:**
  - All reusable UI in `src/components/`
  - Example: `Navbar.tsx`, `Hero.tsx`, `Footer.tsx`, `Benefits.tsx`, etc.
  - Data for components (e.g., testimonials, FAQs) in `data.js`
- **Styling:**
  - Tailwind CSS config: `tailwind.config.ts`
  - Global styles: `src/app/globals.css`, `css/tailwind.css`
- **Assets:**
  - Images: `public/img/` and subfolders
  - SVGs/logos: `public/`

## Developer Workflow
- **Install:** `yarn install` or `npm install`
- **Dev Server:** `yarn dev` or `npm run dev`
- **Build:** `yarn build` or `npm run build`
- **Deploy:** Use Vercel for production; see README for button

## Patterns & Conventions
- **Component Props:** Use TypeScript for props typing; see `types.ts` for shared types
- **Dark Mode:** Controlled via `DarkSwitch.tsx` (uses Tailwind dark classes)
- **Section Titles:** Use `SectionTitle.tsx` for consistent headings
- **FAQ/Disclosure:** Interactive FAQ via `DisclosureClient.tsx`
- **Popup Widget:** `PopupWidget.tsx` for chat/contact popups
- **No API routes or backend logic**; this is a static frontend template

## Customization
- **Add new sections:** Create new component in `src/components/`, import into `page.tsx`
- **Change branding:** Replace images/logos in `public/`, update text in components
- **Edit styles:** Modify Tailwind config or global CSS

## Example: Adding a New Feature
1. Create `src/components/MyFeature.tsx`
2. Import and use in `src/app/page.tsx`
3. Add any assets to `public/`
4. Use Tailwind classes for styling

## References
- See `README.md` for setup and deployment
- See `src/components/` for UI patterns
- See `tailwind.config.ts` for styling conventions

---
For questions, see README or open an issue on GitHub.
