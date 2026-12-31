<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- The app is a Hebrew (RTL) slide deck: slides are 1920x1080 components wrapped in `SlideLayout`, registered in `src/components/deck/registry.ts`, scaled by `ScaledSlide`. Why: one registry drives the viewer, grid and `/print` route.
- Slide typography uses the `.slide-*` classes and colors use tokens in `src/styles.css`. Why: one token edit restyles every slide.
- Never define components inside a slide component's render. Why: re-renders remount them and restart entry animations.
- Videos are referenced via `.asset.json` pointers, never committed MP4s. Why: large binaries block commits.

- Account sessions use one AuthProvider at the root; presentation routes remain public. Why: account controls stay consistent without restricting the existing deck.
