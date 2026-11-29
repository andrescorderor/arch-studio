# Prompt Desde Cero para v0.dev — Prototipo B (Experiencia Libro Cinematográfico + Logo Animado · Medelsa.)

> **Instrucción importante:** Abre un **chat / proyecto COMPLETAMENTE NUEVO en `v0.dev`** (no lo pegues sobre el proyecto viejo para que v0 no herede el estilo minimalista aburrido anterior). Copia únicamente el contenido dentro del bloque de código y pégalo directo en v0.

---

```text
Create from scratch a jaw-dropping, avant-garde, Awwwards Site-of-the-Day-level interactive website for **Medelsa.** — an independent Mexican architecture studio (Estudio de arquitectura en León, Guanajuato con obra en todo México).

DO NOT make a safe, static, boring minimalist grid website. Every single screen must feel ALIVE, tactile, kinetic, ostentatious in craftsmanship, and unmistakably like stepping inside a living **architectural monograph / physical hardcover sketchbook** blended with the spatial audacity of **OH Architecture** (https://www.oharchitecture.com.au/works) and the poetic Mexican architectural rigor of **Septiembre Arquitectura** (https://www.septiembrearquitectura.com/).

====================================================================
1. STANDALONE WEB BRANDING & CUSTOM ANIMATED LOGO ("Medelsa.")
====================================================================
- Medelsa wants a **completely fresh, standalone visual identity exclusively for this website** built around the name **Medelsa.** (ALWAYS initial capital M only — never all-caps MEDELSA).
- NEVER use the word "despacho" anywhere. ALWAYS use "Estudio" or "Estudio de arquitectura".
- **Design a Custom Animated Architectural Logo / Kinetic Brand Mark for `Medelsa.`:**
  - Build a bespoke SVG geometric emblem paired with a bold architectural wordmark: an unfolding isometric architectural portal / intersecting concrete-and-light planes forming an abstract sculptural **M** with hairline drafting axes.
  - **Animations on the logo:**
    1. In the **opening preloader**, the SVG emblem traces itself line-by-line (`stroke-dashoffset`), solid geometric planes slide into place, and the preloader splits open like a physical hardcover book opening.
    2. In the **persistent header**, hovering the `Medelsa.` mark triggers a crisp geometric plane shift + subtle rotation of its drafting crosshair + color sweep of the period `.` in the active palette accent.
    3. The emblem dynamically adapts its geometric planes to whichever of the 3 Brand Palettes is active!

====================================================================
2. LIVE 3-PALETTE ART & ARCHITECTURE SWITCHER (ALWAYS ACCESSIBLE)
====================================================================
Place a tactile floating **Palette Switcher** pill (bottom-left corner) so the client can test 3 bold artistic color identities live across the entire site (updating backgrounds, paper tones, ink, animated logo planes, book spines, drafting lines, and buttons instantly via CSS custom properties):
1. **Naranja · Gris · Blanco:** Crisp drafting paper `#f6f5f2`, architectural graphite `#2b2e33` (NEVER pure `#000000`), high-voltage architectural orange `#e85d26`, technical concrete gray `#5a5f66`.
2. **Bauhaus:** Warm archival ivory `#f4f1ea`, deep ink charcoal `#22252a`, bold constructivist triad: Bauhaus Red `#d6362c`, Cobalt Blue `#1d4e89`, Ochre Yellow `#e6b325` used as expressive geometric color blocks, spine bands, tabs, and kinetic hovers.
3. **Luis Barragán:** Sun-drenched stucco `#f5efe6`, mineral shadow `#2e2926`, iconic Mexican Modernist planes: Rosa Mexicano `#d82b72`, Terracotta Orange `#d96b27`, Barragán Cobalt `#1e4d91`.

====================================================================
3. GLOBAL HORIZONTAL SEQUENTIAL ENGINE (EVERY PAGE EXCEPT BLOG BODY)
====================================================================
- **ALL pages use a HORIZONTAL scrolling body** (`/`, `/portafolios`, `/portafolios/:category`, `/portafolios/:category/:project`, `/nosotros`, `/menciones`, `/blog`, `/contacto`).
- **THE ONLY VERTICAL PAGE** is the individual **Blog Article reader (`/blog/:slug`)**.
- **Smooth Wheel-to-Horizontal Engine:** Scrolling vertically with a mouse wheel or trackpad smoothly translates into horizontal left-to-right movement with physical inertia, PLUS touch swipe, keyboard `←` / `→` arrows, and drag-to-scroll.
- **Live Architectural Scale Ruler (Bottom Edge):** A continuous horizontal drafting ruler (`00m · 05m · 10m · 15m...` + animated moving needle + chapter indicator) tracks horizontal progress across the page.
- **Sequential Choreography:** Every horizontal panel must animate into life as it enters view — split-text headline reveals, velocity-driven subtle skew/parallax, SVG blueprint/crosshair lines drawing themselves, curtain/ink image wipes, and tactile hover reactions on every photo, title, and button.

====================================================================
4. TACTILE 3D BOOK & PAGE-FLIP EXPERIENCE ("HOJEAR")
====================================================================
A) **PORTAFOLIOS LISTING (`/portafolios`):**
- Show **3 monumental physical hardcover architectural books** (e.g. *01 · Residencial*, *02 · Corporativo*, *03 · Espacio Público*), framed **1 full-screen book per viewport** so swiping or scrolling horizontally glides dramatically from Book 1 → Book 2 → Book 3.
- Each book must look physical and collectible: textured hardcover board, visible 3D spine with embossed `Medelsa.` monogram & volume number, stacked paper page edges on the right side, dynamic **3D mouse-tilt perspective** (`perspective(1400px) rotateX/rotateY`), ambient cast shadow, and an interactive `"Abrir libro →"` magnetic badge.

B) **OPENING A BOOK & FLIPPING PROJECTS (`/portafolios/:category`):**
- Selecting a book triggers a dramatic **3D hardcover opening animation** (`rotateY(-160deg)` with spine crease shadow) transitioning directly into an **open double-page architectural book** containing **6 projects** (`01 / 06` through `06 / 06`).
- **Real "Hojear" (Page-Flip) Animation:** Users can literally **flip pages** forward and backward through the 6 projects (via horizontal scroll, swipe, clicking the page corner curl, or prev/next folio controls) using a **true 3D perspective page-turn animation** (`transform-style: preserve-3d`, `rotateY` sheet flip across the center spine with realistic dynamic fold shadow and paper highlight!).

C) **PROJECT DETAIL (`/portafolios/:category/:project`) — PRINTED ARCHITECTURAL SKETCHBOOK:**
- Clicking "Explorar obra" inside a project spread opens a rich horizontal **architect's drawing sketchbook / cuaderno de portafolio**.
- **Printed-on-Sketch-Paper Aesthetic:** Background features subtle warm cotton paper grain + faint millimeter drafting grid + architectural crop marks, compass ticks, elevation hairlines, and handwritten/mono margin annotations. Every photograph, render, floor plan, and section looks **printed directly onto the paper** (`mix-blend-multiply` / paper-bound edges — ZERO floating SaaS cards or glossy modals).
- **STRICT RULE — ZERO EXPANDABLE IMAGES:** No photo, render, plan, or section may expand, zoom, or open in a lightbox/modal when clicked. Every image stays strictly embedded and printed into the layout.
- **Variable Structure Across Projects (~6 projects per portfolio):** Give each project a **different bespoke sketchbook layout composition** and a **different subset of content** from these fields (do not force every project to show all fields in the same order):
  - **Plano** (include crisp custom SVG architectural floor plan drawings!)
  - **Renders** (architectural 3D renders)
  - **Fotos de Fachadas** (exterior facade photography)
  - **Cortes** (include crisp custom SVG architectural section drawings!)
  - **Año**, **Status** (*Construido / En obra / Anteproyecto*), **Cliente**, **Descripción**, **Metros cuadrados ($m^2$)**

====================================================================
5. REMAINING PAGES & ESSENTIAL DETAILS
====================================================================
- **HOME (`/` — Horizontal Sequential Showcase):**
  - Panel 1: Kinetic Hero with the animated `Medelsa.` emblem, monumental typographic composition, live parallax architectural photography, animated blueprint lines, and pulsing `"Desliza para recorrer →"` cue.
  - Panel 2: Interactive 3D preview of the 3 Portfolio Books with instant jump into any volume.
  - Panel 3: Studio manifesto + animated architectural scale counters + link to `/nosotros`.
  - Panel 4: Closing horizontal spread with the 3-field Contact Form (`Teléfono o correo`, `Asunto`, `Mensaje`), coordinates (`21°07′N · 101°41′W · León, Gto.`), and the **discreet minimalist key icon** linking to `/admin` (never write the word "Admin").
- **NOSOTROS (`/nosotros` — Horizontal):**
  - Panel 1: Prominent main Studio photograph + studio philosophy.
  - Panels 2, 3, 4: **3 Team Members**, each with a rich editorial spread showing **Photo, Name, Role, and Bio** with staggered kinetic entrance and paper-printed portrait framing.
- **BLOGS (`/blog` & `/blog/:slug` & `/admin`):**
  - `/blog`: **Horizontal book/folio selection identical in feel to Portafolios**, WITH interactive **Blog Category bookmark tabs** (*Todas*, *Procesos*, *Materialidad*, *Obra*, *Ensayos*) and hover page-lift animations.
  - `/blog/:slug`: **THE ONLY VERTICAL SCROLL PAGE**, designed like an editorial print essay with category tag, reading progress bar, large cover photo, rich typography, pull-quotes, and inline embedded photography.
  - `/admin`: Clean CMS view strictly for **Blogs** and **Blog Categories** (create/rename/delete categories + create/edit articles assigning a category, cover photo, and rich text with inline photos).
- **FLOATING CONTACT DOCK (Global except `/contacto` & `/admin`):**
  - Vertical stack of **translucent glassmorphic circular icon buttons** (`backdrop-blur-xl`) in the bottom-right corner on both desktop and mobile (Email, WhatsApp, Contact Form modal).
- **LANGUAGE SWITCHER:** Subtle `ES / EN / JA` pill in header (Spanish default).
- **CUSTOM ARCHITECTURAL CURSOR (Desktop):** Subtle precision crosshair cursor (`+`) that morphs into `"HOJEAR"`, `"ABRIR"`, or `"VER"` on interactive elements.

Build the complete, working multi-view Next.js/React prototype with realistic Spanish architectural copy, 6 varied projects per portfolio (18 total or 6 rich projects across the 3 volumes with custom SVG architectural plans & sections + high-res architectural photography), 3 team members, and 4 categorized blog essays so every single animation, page-flip, horizontal scroll, and palette switch can be experienced immediately.
```
