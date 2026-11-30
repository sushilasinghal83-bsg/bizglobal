# Repeatable Scroll Animations Across All Sections

Upgrade the website’s scroll-reveal motion system so entrance animations replay smoothly every time a user scrolls up or down to a section—including the top hero banners—with crisp, snappy pacing and zero flickering on dense tables, entity cards, and enquiry forms.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The plan below incorporates all preferences confirmed during clarification. Review the behavior summary and approve to begin implementation.

- **Confirmed Decision 1 — Full-Site Coverage Including Heroes**: Every major section on both the homepage and all 18 country detail pages—including top hero headlines, search/action bars, landmark metric strips, service showcases, and footers—will replay its entrance animation whenever it re-enters the viewport.
- **Confirmed Decision 2 — Smooth & Snappy Pacing**: Re-entry transitions will use tighter slide distances and faster, high-responsiveness easing so rapid up-and-down scrolling feels crisp and never leaves content lagging behind the scroll position.
- **Confirmed Decision 3 — Flicker-Free Dense Content**: Section headers and showcase blocks replay on every scroll, while dense interactive or tall reading surfaces—such as Tax & Statutory Compliance tables, Enquiry/Contact forms, and multi-detail Legal Structure cards—will remain stable once revealed so users never experience disappearing text while reading or typing.

---

## 1. Overview & Core Concept

- **What It Does**: Replaces one-time-only viewport triggers (`once: true`) with a deliberate dual-policy motion system where visual sections, hero banners, and staggered showcase grids gracefully reset upon leaving the screen and smoothly animate back in whenever the user scrolls to them again (whether scrolling down or back up).
- **Target Audience / Persona**: Prospective global founders, CFOs, and corporate advisors browsing BSG BizSetupGlobal across desktop, tablet, and mobile devices, exploring multiple regions and scrolling back to compare markets or services.
- **Key Value**: Gives the entire website a responsive, living editorial feel during repeated exploration while preserving effortless readability on data-heavy statutory tables and lead-capture forms.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Initial Page Load (Hero Entrance)**: On load, the homepage hero (kicker, display headline, value proposition, country search bar, and dual primary actions) and country page hero (breadcrumb, landmark headline, summary, primary CTAs, and 5-metric strip) perform a crisp staggered entrance.
2. **Scrolling Down the Page**: Each section—Global Service Map header, 6-Region showcase cards, India Practice highlights, Core Capabilities grid, How We Work timeline (including its animated gold connector bar), Why BSG trust points, FAQ headers, and Footer columns—slides and fades into place with tight, coordinated rhythm.
3. **Scrolling Back Up & Down**: Once a section fully leaves the viewport, it quietly resets to its subtle ready state; scrolling back into view smoothly replays its entrance without jarring jumps or blank delays.
4. **Reading Dense Tables & Filling Forms**: While scrolling through the Tax & Statutory Compliance Calendar, inspecting individual Legal Entity Structure cards, or typing inside the Enquiry Form, the table, cards, and form stay rock-steady and never flicker out of view.

### Visual Identity & Theme
- **Aesthetic Direction**: Preserves BSG BizSetupGlobal’s refined light-first architectural aesthetic (crisp white `#FFFFFF` and soft architectural grey `#F5F7FA` surfaces with deep Navy `#0B1D33` and champagne gold `#C9A45C` / `#E5C987` accents in Light mode; deep Navy `#0B1D33` and `#102B49` surfaces in Dark mode).
- **Typography & Hierarchy**: Maintains the existing display, body, and tabular monospace hierarchy unchanged—ensuring zero layout shift (`CLS = 0`) during repeated animations.
- **Interactive Feedback & Motion**:
  - **Compositor-Only Motion**: Strictly animates `transform` (`translateY`, `translateX`, `scale`, `scaleX`) and `opacity` for 60fps smoothness across desktop and mobile.
  - **Snappy Pacing Budget**: Default reveal duration tuned to `0.36s–0.44s`, slide distance trimmed to `14px–16px`, and stagger cadence tightened to `0.04s–0.05s` using a crisp deceleration curve (`[0.22, 1, 0.36, 1]`).
  - **Accessibility**: Full `prefers-reduced-motion` respect so users who prefer reduced motion see instant, non-animated content.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Dual Viewport Policy (`replay` vs. `once`)**
  - *Chosen Approach*: Default section reveal primitives and staggered grids to repeatable viewport playback (`once: false`), while exposing an explicit `once` opt-in used specifically for tall data tables, contact forms, and dense entity structure cards.
  - *Why*: Replaying animations on tall tables or forms can trigger an unwanted fade-out while a user is mid-scroll reading rows or entering contact details on smaller mobile screens. Separating section-block choreography from dense utility surfaces delivers both lively scroll motion and rock-solid usability.
  - *Alternatives Considered*: Blindly setting `once: false` globally on every single element (rejected because tall compliance tables and forms can flicker or hide mid-interaction on mobile viewports).

- **Decision 2 — Hero Banner Viewport Re-Triggering**
  - *Chosen Approach*: Convert mount-only hero text, action buttons, and metric strip animations (`animate=...`) to repeatable viewport-triggered animations (`whileInView=...` with `once: false`).
  - *Why*: Mount-only animations only play once when the page loads; switching them to `whileInView` ensures that scrolling down the page and returning to the top replays the hero choreography seamlessly, while still firing immediately on initial page load.
  - *Alternatives Considered*: Using scroll-listener React state resets (rejected as heavier and less fluid than native IntersectionObserver-backed `whileInView`).

- **Decision 3 — Low Intersection Threshold (`amount: 'some'` / `0.08`) for Re-Entry Reliability**
  - *Chosen Approach*: Use a forgiving viewport visibility threshold (`amount: 0.08` for standard blocks and `amount: 'some'` for tall staggered containers) with subtle vertical travel (`14px–16px`).
  - *Why*: High thresholds (e.g., `0.3+`) can cause tall multi-card grids on mobile phones to stay invisible because less than 30% of the container fits on screen at once. A low threshold guarantees immediate, reliable triggers on every screen size.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Flow
```text
┌──────────────────────────────────────────────────────────────────────┐
│                   Shared Motion Primitives Layer                     │
│  ┌──────────────────────────────┐  ┌──────────────────────────────┐  │
│  │ VIEWPORT_REPEAT (Default)    │  │ VIEWPORT_ONCE (Dense Safe)   │  │
│  │ • once: false                │  │ • once: true                 │  │
│  │ • amount: 0.08 / 'some'      │  │ • amount: 0.08               │  │
│  │ • Snappy 0.38s / 16px motion │  │ • Zero flicker on tall UI    │  │
│  └──────────────┬───────────────┘  └──────────────┬───────────────┘  │
└─────────────────┼─────────────────────────────────┼──────────────────┘
                  │                                 │
      ┌───────────▼───────────┐         ┌───────────▼───────────┐
      │  Repeatable Sections  │         │  Stable Utility UI    │
      │  (Replays Every Time) │         │  (No Mid-Read Flicker)│
      ├───────────────────────┤         ├───────────────────────┤
      │ • Homepage Hero Block │         │ • Compliance Calendar │
      │ • Country Page Hero   │         │   Data Table          │
      │ • Global Map Header   │         │ • Enquiry / Contact   │
      │ • 6 Region Cards      │         │   Forms (Home & Ctry) │
      │ • India & Services    │         │ • Detailed Legal      │
      │ • How We Work + Bar   │         │   Entity Cards        │
      │ • Why BSG & FAQ List  │         │                       │
      │ • Roadmap Header      │         │                       │
      │ • Footer Columns      │         │                       │
      └───────────────────────┘         └───────────────────────┘
```

### State & Interaction Behavior
- **Zero Extra React State Overhead**: Viewport replay is handled declaratively via Motion’s built-in IntersectionObserver (`whileInView` + `viewport={{ once: false }}`), avoiding manual scroll listeners or React re-renders during scrolling.
- **Interactive Controls Preserved**: Existing interactive transitions—country search command palette, region explorer modal, state/zone workbench switcher, entity category filter tabs, and roadmap step selector—retain their spring micro-interactions (`AnimatePresence` / `layoutId`) completely intact.
- **Reduced Motion Compliance**: Wrap or guard viewport animations so OS-level reduced-motion preferences continue to be respected cleanly.
