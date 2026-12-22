---
name: wcag
description: Web Content Accessibility Guidelines (WCAG) 2.2 reference. Use when building, reviewing, or auditing web UI for accessibility, checking contrast, keyboard access, focus, forms, semantics, or naming a success criterion (e.g. "1.4.3 Contrast", "2.4.7 Focus Visible", "AA compliant").
---

# WCAG 2.2

Normative text of all 87 success criteria lives in `references/wcag22.md`
(principles, guidelines, level A/AA/AAA, links to Understanding and Quick Reference).

## How to apply

1. Default target is **WCAG 2.2 Level AA** unless the user names another level.
   SC 4.1.1 Parsing is obsolete and removed; do not cite it.
2. Find the relevant success criterion in `references/wcag22.md` before claiming a
   pass or fail, and cite it by number and level (e.g. "1.4.3 Contrast (Minimum), AA").
3. Only judge what you can see in the code or rendered page. If a check needs a
   tool (contrast ratio, screen reader, zoom), say so instead of assuming.
4. Report as a short list: SC number + level, what fails, where (file/selector),
   and the concrete fix. Do not invent criteria.

## Fast checks for web apps

- Text contrast 4.5:1 (3:1 for large text), UI components and focus 3:1 (1.4.3, 1.4.11).
- All interactive controls reachable and operable by keyboard, visible focus (2.1.1, 2.4.7).
- Real `<button>`, `<a>`, `<label for>`; icon-only buttons have `aria-label` (4.1.2, 3.3.2).
- Images have `alt`; decorative ones `alt=""` or `aria-hidden` (1.1.1).
- Headings in order, one `h1`, landmarks/`lang` set (1.3.1, 2.4.6).
- Status messages use `role="status"` / `aria-live` (4.1.3).
- Target size at least 24x24 CSS px (2.5.8), focus not hidden by sticky bars (2.4.11).
- `prefers-reduced-motion` respected for animations (2.3.3).
- Zoom to 200% and 320px width without horizontal scroll or lost content (1.4.4, 1.4.10).
- Errors identified in text, not color alone, with suggestions (3.3.1, 1.4.1).
