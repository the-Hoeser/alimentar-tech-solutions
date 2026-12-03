# Project guide for Claude

## Goal
Build a real, production-quality website for Alimentar Tech Solutions. Clear, specific, and fast. It should look like a real company's product, not a generic template.

## Token and effort discipline
- Read only the files you need. Use targeted Grep/Glob before opening large files. Read with offset/limit for long files.
- Make small, surgical edits. Don't rewrite whole files to change a few lines.
- Don't re-read a file you just edited.
- Don't restate the request or narrate every step. Report results briefly.
- Don't create docs, READMEs, or summaries nobody asked for.
- Don't add dependencies unless they are needed. Prefer plain HTML, CSS, and small vanilla JS before adding frameworks.
- Ask one clear question when a decision is truly the user's to make. Otherwise pick a sensible default and state it.

## Avoiding generic "AI slop"
- No filler copy: avoid "Unlock", "Revolutionize", "Seamless", "Empower", "Cutting-edge", "Next-generation", "Elevate your", and similar buzzwords.
- No invented facts: no made-up testimonials, client logos, stats, awards, prices, or team bios. Use placeholders clearly marked as placeholders (e.g. `[Client name]`).
- No gratuitous gradients, glassmorphism, emoji icons, or decorative blobs. Use one deliberate accent color and a clear type scale.
- Use real semantic HTML (`header`, `nav`, `main`, `section`, `footer`, headings in order), real alt text, and visible focus states.
- Keep code plain and readable: no unused abstractions, no boilerplate comments that restate the code, no dead code, no speculative config.
- Match the existing code style once it exists. Don't introduce a second style.

## Quality bar
- Pages must work on phone and desktop widths.
- Meet WCAG 2.1 AA for contrast and keyboard navigation.
- Check a page visually in a real browser before calling it done when feasible.
- Keep pages light: optimize images, avoid large unused assets, and lazy-load below-the-fold media.

## Git
- Develop on the branch `claude/gracious-darwin-9kh1rh`. Do not push to other branches without permission.
- Do not open a pull request unless the user asks for one.
