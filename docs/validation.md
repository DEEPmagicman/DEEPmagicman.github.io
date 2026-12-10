# Portfolio validation

Checked December 10, 2026.

## Source and asset checks

- `npm run check`: JavaScript syntax, duplicate HTML IDs, local files, fragment links, locally hosted CSS font references, PDF signature, and absence of em dashes in authored website copy.
- Downloadable PDF is a direct copy of the supplied 2026.5 resume.
- No runtime npm packages, third-party scripts, external font requests, analytics, API keys, or simulated contact form.
- Core portfolio copy and navigation are HTML. Reveal styling is enabled only when JavaScript runs, with an IntersectionObserver fallback.
- Reduced-motion stylesheet disables animation, transition, and smooth scroll. This was inspected in source; an OS-level reduced-motion session was not run.

## Browser checks

Used the local in-app browser against the actual HTTP server.

- Desktop at 1440 × 1000: inspected hero, project composition, contribution dialog, and about section.
- Mobile at 390 × 844: inspected hero, modal, after-hours, contact, and footer; tested menu expansion and closure after section selection.
- Small phone at 320 × 740 and tablet at 768 × 1024: document width equals viewport width. Also confirmed no horizontal overflow at 390 and 1440.
- Found decorative orbit overflow during the first mobile pass; fixed it with clipping on the illustration container and rechecked.
- Found a decorative annotation overlapping the native demo button at tablet width; disabled pointer interception on annotations and verified the save action changes its pressed state and shows feedback.
- All six project dialogs open with the correct contribution content. Speakeasy, ConfirmTkt, and Kuku FM link to the supplied App Store destinations. Older projects use direct email rather than guessed public URLs.
- Escape closes the native dialog; explicit close works. Focus returns to the opener. Native modal behavior handles focus containment.
- Payment demo gives visual feedback and explicitly says no payment was made.
- Offline demo updates its state and wording. It does not pretend to change the visitor’s network connection.
- Native-mode save interaction, all three mode controls, after-hours interaction, and copy-email feedback are checked.
- India clock renders IST time. Browser console contains no errors or warnings during the tested interactions.
- Current rendered page contains no em dashes.

## Remaining limits

This is browser QA in one browser engine, not a full cross-browser or physical-device certification. No Lighthouse score or conversion-rate claim is made. Formal assistive-technology testing, real iPhone Safari, and Chrome/Firefox have not been run. External links are sourced from supplied documents and public repository evidence; current App Store availability in every region is not established. GitHub Pages publication is not verified because no push or remote settings change was performed.

For deeper project stories, real approved product screenshots, team scope, and measurable before/after results would improve the evidence. They were not invented to fill the design.

## Additional projects and leadership update

- Added Out&safe, SurvivorMatch, and JoyCo as three direct App Store cards, bringing the visible project list to nine. Verified the destination IDs and public product descriptions with Apple’s lookup metadata.
- Added user-confirmed Speakeasy leadership, client collaboration, product-flow clarification, and web/backend structure responsibilities to the featured card, contribution dialog, and about copy.
- Inspected the new cards at desktop 1440 × 1000 and mobile 390 × 844. Document width also equals viewport width at 320 × 740. Links retain the three exact user-supplied App Store destinations.
- Opened the updated Speakeasy dialog and checked its rendered leadership wording. No browser console errors or warnings were observed.
- `npm run check` and `git diff --check` pass after these additions. No em dashes were introduced.

## Flagship ecosystems and hover update

- Inspected the reference site’s opening and selected-work cards in the browser. Used the project-evidence and visual-panel approach within the existing design.
- Both ecosystem panels render at 1440 px; the new responsive layouts have no horizontal overflow at 320, 390, 768, and 1440 px. Inspected the customer product card and detailed dialog on mobile.
- All five local App Store images loaded successfully in the browser. Each image includes alt text, width/height, lazy loading, and async decoding.
- Speakeasy dialog now links to Consumer, Manager, and Web. MySevaKart dialog links to Customer, Admin, and Rider. Verified rendered labels and exact destination URLs.
- Verified MySevaKart modal opening and Escape dismissal, the existing ConfirmTkt fallback link, and the new Speakeasy detail block.
- Confirmed the pointer-local glow updates its CSS coordinate when interacting with an ecosystem. Decorative overlays use `pointer-events: none`. Reduced-motion and fine-pointer gating were inspected in source; OS preference emulation was not performed.
- Browser console showed no errors or warnings. Fixed missing whitespace in a lead sentence when its line break is hidden on mobile.
- `npm run check` and `git diff --check` passed. No em dashes or Moment entry were added. This revision has not been pushed.

## Header and career journey

- Confirmed rendered header labels “Work” and “Problem solver”; the monogram is absent.
- Confirmed the page contains no Surat text, screenshot-source caption nodes, or work-footnote row. Source credits are retained in the asset provenance file.
- Inspected the career journey at 1440 px and 390 px. Confirmed the ordered progression and no horizontal overflow at 390 px or 320 px.
- `npm run check` and `git diff --check` pass. These wording refinements are local and not pushed.
