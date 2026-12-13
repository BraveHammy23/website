## Gallery Style & Conventions

- **Site Name:** Hammy's Gallery
- **Design Aesthetic:** Clean & Minimal Museum — crisp light gallery walls, generous whitespace, dark ink typography, zero visual clutter so drawings and comics are 100% the star.
- **Content Workflow:** Every artwork lives as a Markdown (`.md`) file in `src/content/artworks/` with matching image in `public/artworks/`. Keep the frontmatter simple (`title`, `date`, `caption`, `image`, `alt`) so it stays easy to author in Obsidian or any text editor.
- **Mobile-first & Fast:** Keep pages static, lightweight, and responsive with no unnecessary client-side JavaScript.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
