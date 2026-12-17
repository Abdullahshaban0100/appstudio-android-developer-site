# Requirements

- Build a public, single-page official landing page for an Android app/game publisher.
- Use static HTML, CSS, and JavaScript only; no backend, database, login, CMS, Firebase, Supabase, or fake contact form.
- Keep publisher identity, colors, typography, hero visual, contact details, social links, and platform links editable from centralized data.
- Keep application records in `data/apps.json`; the initial record is فِطنة: تحدي الرياضيات / `com.fitnah.mathbrain` with its supplied Google Play URL, category, and description.
- Support Arabic and English, including complete RTL/LTR switching, translated copy, persisted language selection, and an editable default language.
- Include sticky navigation, active section state, smooth scrolling, mobile menu, scroll reveal, hover/focus states, back-to-top, and reduced-motion support.
- Include About, Applications, What We Do, Developer Information, Official Platforms, Contact, Footer, and a privacy policy page.
- Show only verified/public developer details; omit unavailable email, phone, address, and developer profile values rather than inventing them.
- Keep `app-ads.txt` in the project root with the exact supplied AdMob line.
- Include SEO metadata, Open Graph tags, favicon, `robots.txt`, `sitemap.xml`, and `manus-routes.json`.
- Prepare the project for free static hosting with HTTPS and a free subdomain; document deployment options in README.
