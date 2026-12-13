# Hammy's Gallery — Homepage Design Plan

## Vision
**Hammy's Gallery** is a clean, minimal museum-style visual gallery showcasing drawings, art, and comics.

## Visual Style
- **Theme:** Clean & Minimal Museum — crisp light gallery walls (`#fafafa` / `#ffffff`), subtle hairline borders, generous whitespace, high-contrast dark ink typography (`#141414`), muted museum-plaque captions (`#595959`).
- **Artwork first:** No visual clutter or competing neon chrome — the drawings and comics are 100% the star.

## Homepage Structure
1. **Minimal Header:** "Hammy's Gallery" wordmark + short 1-line artist bio.
2. **Simple Museum Grid:** Clean responsive grid of artwork cards. Each card shows:
   - Artwork image (framed cleanly on a subtle gallery mat)
   - Title
   - Date
   - Short caption
3. **Small About Section & Footer:** Brief artist note and minimal footer.

## Adding New Artworks (Obsidian-Friendly!)
Artworks are managed with an **Astro Content Collection** in `src/content/artworks/`:
- Place your drawing/comic image in `public/artworks/` (e.g., `public/artworks/dragon-sketch.png`).
- Create a Markdown (`.md`) file in `src/content/artworks/` (e.g., `dragon-sketch.md`):
  ```markdown
  ---
  title: "Dragon Sketch"
  date: 2026-12-13
  caption: "Drawn in pencil and inked with a fine-tip pen."
  image: "/artworks/dragon-sketch.png"
  alt: "A pencil and ink drawing of a dragon perched on a mountain"
  ---
  ```
- Newest artworks automatically appear first in the museum grid!
