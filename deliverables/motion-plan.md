# Motion & Interactive Engineering Plan — Changshu Dazheng Electromechanical Equipment Co., Ltd

## Design Direction & Theme Constraints
- Aesthetic inspired by **https://antigravity.google/** (visited 2026-12-13, luminous `#ffffff` studio canvas, pill CTAs, crisp geometric sans hierarchy, ambient spatial telemetry grid) adapted strictly for light-mode industrial B2B engineering (**NO black or dark page background**; `https://openai.com/index/gpt-6-astra/` returned HTTP 403 anti-bot challenge and was documented without bypass).
- Strictly upholds `VIS-WHITE-SURFACE-NO-BLUE-BG` (`#ffffff` pure white surfaces with `#0C236B` logo navy + `#0284C7` engineering cobalt accents), `VIS-MOTION-NO-PREMATURE-COMPLETION` (ZERO global 15-second or timer-based premature reveal completion), and `VIS-MOTION-FAIL-SAFE-CONTENT-VISIBILITY`.

## Selected Motion Scenes (4)
1. **Scene 1 — Interactive Three.js Pipe Fitting & Manifold Welding 3D Engineering Stage (`<PipeWeldingThreeStudio />`)**
   - Light architectural white WebGL canvas (`<= 680px` desktop height, `<= 440px` mobile canvas height) with real-time orbital camera drag, ambient studio lighting, and 4 interactive client configurations matching actual deliverables:
     1) Multi-Branch Stainless Header Manifold (`DZ-HM-500`)
     2) Precision TIG Saddle Branch Joint (`DZ-SW-220`)
     3) Horizontal Shell-and-Tube Heat Exchanger (`DZ-HE-800`)
     4) Modular Recovery Skid Spool Assembly (`Case: Panjin`)
   - Interactive controls: Assembly Switcher, **Seam Weld Inspection** toggle (highlights TIG/GTH3030 seam welds with animated arc trajectory), Material Spec preset (`SUS 304 / 316L` / `Deoxidized Copper` / `Carbon Steel`), and live specs (`TD-G6024`, `GTH3030`, `YB-DC-80W`, `4DSB-10`).
   - Deterministic `prefers-reduced-motion: reduce` and WebGL-unavailable fallback: automatically renders crisp interactive orthographic CAD SVG schematic with full assembly switching and parameter readouts.
2. **Scene 2 — Viewport-Triggered CountUp Capacity & Workforce KPIs (`CountUpKPIBand`)**
   - `2017` Year Founded, `3,200` m2 Standard Workshop, `30` Engineering & Technical Team (`8` Engineers, `12` Skilled Welders), `20-50` Tons/Month Welding Output.
   - Starts animated ease-out count ONLY when IntersectionObserver confirms actual viewport intersection; reduced-motion renders final numbers immediately; ZERO premature 15s completion.
3. **Scene 3 — Sticky 4-Zone Pipe Welding & Vessel Fabrication Showcase (`original-sticky-chapter-showcase` adaptation)**
   - Adapts downloaded Anli component pattern onto `#ffffff` canvas with crisp hairline `#e2e8f0` cards:
     - Zone 1: Laser & 3D Pipe Coping (`TD-G6024`, `MF-3015-3000W`, `GB4240/60`)
     - Zone 2: Three-Roll Forming & Edge Beveling (`WII-16*2500`, `GMMA-60S`, `MKF-200T-4000`)
     - Zone 3: Automated Seam, Robotic & TIG Welding (`GTH3030`, `YB-DC-80W`, `Riland WS 400GT / WSME 500I`, `FT-IPJ-W2000`)
     - Zone 4: Class D Vessel Hydrostatic Verification & Delivery (`4DSB-10`, ISO 9001:2015)
4. **Scene 4 — Standalone Certificate Rail & Grouped Procurement FAQ (`original-certificate-motion` + `original-grouped-faq` pure-white adaptations)**
   - Displays every verified certificate individually (`English ISO 9001:2015 PDF`, `Chinese ISO 9001:2015`, `Class D Special Equipment Production License`, `2025 Enterprise Business License`) with click/keyboard lightbox inspection + keyboard-accessible accordion FAQ (zero warranty/guarantee terms).

## Fresh External Motion Candidates Considered (`>= 2`)
1. `original-sticky-chapter-showcase` (Anli Library MCP, `1.0.0+8a293909...`) — Selected & adapted to pure white background for Workshop Bays.
2. `original-grouped-faq` (Anli Library MCP, `1.0.0+2705cb80...`) — Selected & adapted to `#ffffff` surface for 16 real FAQs.
3. `original-certificate-motion` (Anli Library MCP, `1.0.0+14f02185...`) — Pattern referenced for independent certificate inspection track; replaced warm beige surface with `#ffffff`.
4. `original-product-mega-menu` (Anli Library MCP, `1.0.0+80f4e00e...`) — Selected pattern for keyboard-accessible category dropdown in header.
5. **External Three.js + Antigravity Light Orbital Geometry** — Bespoke `@react-three/fiber` / `three` WebGL scene authored natively for pipe manifold & saddle weld visualization in light studio mode.

## Multi-Viewport & Reduced-Motion Verification Plan
- **Desktop (`1440x900`)**: WebGL canvas <= 680px single viewport, zero clipping, sticky showcase tracks scroll cleanly, CountUp plays once on real viewport intersection.
- **Mobile (`390x844`)**: Stacked compact 3D stage (340px canvas + below tabs), zero horizontal overflow, accordion FAQ + certificate cards single-column cleanly framed.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Immediate reveal state, static SVG CAD schematic replacing 3D frame loop, final KPI digits shown without interpolation, banner auto-advance paused.
