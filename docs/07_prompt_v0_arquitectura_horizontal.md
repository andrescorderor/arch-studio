# Prompt Maestro para v0.dev — Rediseño Horizontal & Cuaderno de Arquitectura · Medelsa.

> **Uso:** Copia y pega este prompt completo en `v0.dev` para generar la nueva experiencia UI/UX interactiva de **Medelsa.** con las 3 variaciones de marca seleccionables en vivo. Una vez que el cliente apruebe el diseño y la paleta en v0, portamos exactamente la interfaz aprobada al repositorio `arch-studio` (ya preparado con Firestore, `/admin` de Blogs con Categorías y motor ES/EN/JA).

---

```text
Build a bold, award-winning, highly animated architectural studio website for **Medelsa.** (Estudio de arquitectura en León, Guanajuato con proyectos en todo México) inspired by **OH Architecture** (https://www.oharchitecture.com.au/ & https://www.oharchitecture.com.au/works) and **Septiembre Arquitectura** (https://www.septiembrearquitectura.com/).

CRITICAL BRAND & TERMINOLOGY RULES:
- Brand name is ALWAYS "Medelsa." (only initial M capitalized, never all-caps MEDELSA).
- NEVER use the word "despacho" anywhere in the UI or copy. ALWAYS use "Estudio" or "Estudio de arquitectura".
- Language: Spanish by default (with a subtle ES / EN / JA language switcher in the header).
- Discreet admin access: ONLY a subtle minimalist key icon in the closing/footer area linking to `/admin` (never display the word "Admin").
- Floating contact dock: Translucent glassmorphic circular icon buttons stacked vertically in the bottom-right corner on both desktop and mobile (WhatsApp, Email, Contact Form).

====================================================================
1. GLOBAL HORIZONTAL SCROLL EXPERIENCE (CORE ARCHITECTURE)
====================================================================
- **EVERY PAGE on the site MUST have a HORIZONTAL body experience** (Home `/`, Portafolios `/portafolios`, Portfolio Detail `/portafolios/:category`, Project Sketchbook `/portafolios/:category/:project`, Nosotros `/nosotros`, Menciones `/menciones`, Blog Index `/blog`, Contacto `/contacto`) **EXCEPT the Blog Article reading view (`/blog/:slug`), which is the ONLY page with a traditional VERTICAL body.**
- Translate vertical mouse wheel / trackpad scroll smoothly into horizontal left-to-right progression (`wheel` -> smooth inertial horizontal scroll + touch swipe + optional prev/next keyboard arrows + subtle architectural horizontal progress bar / ruler at the bottom edge).
- Treat the entire website as a **sequential, choreographed horizontal journey** where elements enter, reveal, parallax, and transform sequentially as the user scrolls horizontally through each chapter/frame.

====================================================================
2. LIVE 3-PALETTE BRANDING SWITCHER (FOR CLIENT PRESENTATION)
====================================================================
Include a sleek, floating theme-switcher pill (e.g. top-right or bottom-left corner, unobtrusive and labeled "Paleta") allowing the client to switch live across **3 distinct art/architectural palettes** across the entire site instantly via CSS variables:
1. **Naranja · Gris · Blanco:** Crisp paper white `#f7f6f4` / `#ffffff`, architectural graphite `#33363b` (never pure `#000000`), vibrant architectural orange accent `#e85d26`, technical gray lines `#52565c`.
2. **Bauhaus:** Warm archival ivory `#f4f1ea`, ink charcoal `#22252a`, geometric Bauhaus triad accents: Bauhaus Red `#d6362c`, Cobalt Blue `#1d4e89`, Ochre Yellow `#e6b325` applied tastefully to geometric markers, book spines, category tabs, and kinetic hovers.
3. **Luis Barragán:** Sun-baked stucco off-white `#f5efe6`, mineral shadow `#2e2926`, iconic Mexican modernist accents: Rosa Mexicano `#d82b72`, Terracotta Orange `#d96b27`, Barragán Cobalt `#1e4d91` used with bold architectural poise.

====================================================================
3. SATISFYING, BOLD ANIMATIONS EVERYWHERE
====================================================================
Every interaction must feel tactile, surprising, and satisfying (never boring or static):
- **Horizontal Scroll Choreography:** Smooth inertial horizontal scrolling, parallax layers at different speeds, SVG architectural hairlines/crosshairs that draw themselves (`stroke-dashoffset`) as frames enter the viewport.
- **Kinetic Typography:** Oversized architectural titles with split-line reveal masks, subtle horizontal skew/drift tied to scroll velocity, and interactive underline/color-sweep hover states.
- **Tactile Photos & Buttons:** Curtain/ink-wipe image reveals on entry, magnetic hover response on buttons, 3D tilt/depth on portfolio books, and smooth architectural curtain transitions between pages.

====================================================================
4. PAGE-BY-PAGE SPECIFICATION
====================================================================

A) HOME (`/`) — Sequential Horizontal Narrative:
- Frame 1 (Hero): Monumental full-viewport architectural opening with slow cinematic motion, bold typography ("Medelsa." + architectural manifesto), subtle animated blueprint grid lines, and a clear horizontal scroll cue ("Desliza →").
- Frame 2: Teaser preview of the 3 Portfolio Books with kinetic hover lift.
- Frame 3: Brief editorial statement of the Studio ("El Estudio") with animated architectural metrics/year and link to `/nosotros`.
- Frame 4: Closing contact panel with the 3-field form (`Teléfono o correo`, `Asunto`, `Mensaje`), studio coordinates (`León, Gto. · Todo México`), and discreet key icon for `/admin`.

B) PORTAFOLIOS (`/portafolios` & `/portafolios/:category`) — 3 Books + 3D Page-Flip ("Hojear"):
- **Portfolio Listing (`/portafolios`):** Present **3 physical architectural portfolio books / monographs** (e.g., *01 Residencial*, *02 Corporativo*, *03 Espacio Público*), displayed **1 full book per screen/viewport** so the user swipes or scrolls horizontally from Book 1 -> Book 2 -> Book 3 with dramatic 3D spine/cover depth and tactile hover animations.
- **Opening a Book (`/portafolios/:category`):** Clicking/selecting a book triggers a satisfying **book-opening animation** into that portfolio's ~6 projects.
- **Page-Flip ("Hojear") Interaction:** Inside a portfolio, projects are presented like spreads in an architectural book that the user can **"hojear" (flip pages)** with a real 3D page-turn animation (`perspective` + `rotateY` folding sheet shadow/highlight) via horizontal scroll, swipe, click-edge, or page arrows, showing page numbers like `01 / 06` through `06 / 06`.

C) PROJECT DETAIL (`/portafolios/:category/:project`) — Architectural Sketchbook ("Cuaderno de Dibujo"):
- **Printed-on-Paper / Sketchbook Aesthetic:** The entire horizontal spread MUST look like a physical **architectural drawing sketchbook / portfolio notebook** — subtle paper grain background, faint architectural sketch/drafting grid lines, hand-drawn/technical margin annotations, crop marks, scale bars, and imagery that looks **printed directly onto the paper** (multiply/ink feel, no floating plastic cards or drop shadows).
- **STRICT RULE — NO EXPANDABLE IMAGES:** Clicking any photo, render, plan, or section MUST NEVER open a lightbox, modal, or zoomed fullscreen view. Images remain strictly embedded and printed in place within the sketchbook layout (`pointer-events` non-expandable, zero zoom modal).
- **Variable Structure per Project (~6 projects per portfolio):** Every project can contain a DIFFERENT subset of data and a DIFFERENT horizontal spread composition (`sketch-spread`, `monograph`, `blueprint-grid`) rather than repeating the exact same rigid template. Support all of these optional blocks cleanly across the sample projects:
  - **Plano** (architectural floor plan / blueprint drawing)
  - **Renders** (3D visualization views)
  - **Fotos de Fachadas** (exterior facade photography)
  - **Cortes** (architectural section drawings)
  - **Año** (Year)
  - **Status** (e.g., *Construido*, *En obra*, *Anteproyecto*)
  - **Cliente** (Client name / private)
  - **Descripción** (Architectural narrative)
  - **Metros cuadrados** ($m^2$)
  Make each sample project demonstrate a distinct, bespoke sketchbook spread layout using different combinations of these fields!

D) NOSOTROS (`/nosotros`) — Horizontal Studio & 3-Person Team:
- Horizontal sequential layout.
- Panel 1: Main studio hero photograph (keep prominent studio photo) + concise studio story & philosophy.
- Panels 2–4: **3 Team Members**, each with their own dedicated architectural editorial frame showing: **Photo, Name, Role, and Bio** with smooth sequential entry animations and hover effects.

E) BLOGS (`/blog` & `/blog/:slug` & `/admin`):
- **Blog Selection (`/blog`):** HORIZONTAL book/folio selection experience matching the **same visual style and swipe/flip feel as Portafolios**, WITH **Blog Categories** (e.g. *Todas*, *Procesos*, *Materialidad*, *Ensayos*) displayed as sleek animated category filter tabs/bookmarks.
- **Blog Article Body (`/blog/:slug`):** THE ONLY PAGE WITH A **VERTICAL BODY** for comfortable long-form reading. Show category badge, date, cover image, typography-rich article body with embedded inline photos and architectural pull-quotes, plus a vertical reading progress bar and link back to `/blog`.
- **Admin Mockup (`/admin`):** Clean CMS screen strictly for **Blogs** and **Blog Categories** (create/delete/rename categories + create/edit blog post assigning a category, cover photo, and rich text with inline photos).

F) CONTACTO (`/contacto`):
- Horizontal split panel with Studio info (`León, Guanajuato · Todo México`), animated architectural coordinates, and the 3-field form (`Teléfono o correo`, `Asunto`, `Mensaje / Descripción`) with WhatsApp & Email actions.

Make sure the UI works smoothly on both Desktop (wheel-to-horizontal + drag/arrows) and Mobile (natural horizontal swipe with snap points, zero broken overflow). Include rich sample data (~6 varied projects per portfolio across 3 portfolios, 3 team members, 4 categorized blog articles) and real high-contrast architectural imagery + SVG architectural floor plans/sections so the sketchbook pages look genuinely extraordinary.
```
