# Crosswind Management Services — Static HTML/CSS/JS Website

A plain HTML, CSS and JavaScript website (no framework) for Crosswind Management Services LLP, served as static files from the project's `public/` folder so the preview and published site open it directly at `/`.

## Pages

1. **Home** (`index.html`) — hero with tagline + "Explore Our Services" / "Partner With Us" CTAs, company overview, snapshot of both service lines, Why Crosswind highlights, closing CTA banner.
2. **Services** (`services.html`) — two tracks:
   - Human Resources & Recruitment (Talent Acquisition & Staffing) with the 7 sub-service cards.
   - Digitalization & Publishing Services: intro, format tags (Data Entry, Print, HTML/XML, Web, Mobile, eBook), "From Content to Every Format" section, 12-point Key Differentiators checklist, and the 6-step 01–06 End-to-End Capabilities strip.
3. **Why Crosswind** (`why-crosswind.html`) — hub-style layout with 6 tiles: Expertise, Quality, Technology, Scalability, Partnership, Trust, plus "Stronger Expertise. Better Outcomes." supporting block.
4. **Workflow** (`workflow.html`) — CSS/SVG flow diagram of the digitization-to-distribution pipeline, plus the simplified 6-stage linear summary, "Technology-Enabled Production" highlights and "Delivering Content That Engages, Everywhere" block.
5. **Careers** (`careers.html`) — intro, job listings section with search/role/location/department filters running on sample data in JS (empty-state message noting live openings populate later), no-fee ethical hiring notice, "Send us your resume" CTA.
6. **Contact Us** (`contact.html`) — contact form (Full Name, Email, Company optional, Message) with client-side validation and a success message, plus email `crew@crosswindhr.com` and LinkedIn link.
7. **Privacy Policy** and **Terms of Engagement** — simple placeholder pages linked from the footer.

An About/Company Overview section (founding narrative, Vision, and the five mission pillars as cards) lives on the Home page as its own section, reachable from the nav.

## Shared elements

- Sticky header with logo/wordmark and nav: Home, Services (dropdown: Talent Acquisition & Staffing, Digitalization & Publishing Services), Why Crosswind, Workflow, Careers, Contact Us. Mobile hamburger menu.
- Footer with brand line, quick links, contact (email + LinkedIn), legal links, and auto-updating copyright year.

## Design

- Blue-and-white corporate palette: navy primary, lighter accent blue for highlights/hover, white and light-gray section backgrounds. Defined once as CSS custom properties.
- Clean modern sans-serif type scale with strong heading hierarchy.
- Inline SVG line/duotone icons in blue for service, pillar and mission cards (no external icon library).
- Card grids, numbered process strips, and subtle hover/scroll-reveal motion.
- Fully responsive down to mobile.

## Technical notes

- Files created under `public/`: `index.html` plus the other pages, `assets/css/styles.css`, `assets/js/main.js` (nav toggle, dropdown, form validation, careers filtering, year stamp, scroll reveal). No build step, no dependencies.
- Because the project's dev server serves the React app at `/`, `src/routes/index.tsx` will be replaced with a route that immediately redirects to the static `index.html`, so the preview and published site land on the Crosswind site. Internal links use plain `.html` paths.
- Each page gets its own `<title>`, meta description, Open Graph and Twitter tags, one `<h1>`, semantic sections, alt text, and canonical link; JSON-LD Organization data on the home page.
