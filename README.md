# Akash — portfolio

React + Vite + React Three Fiber. Every project is a Markdown file in `content/`.

```
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
```

## Adding work

1. Copy an example from [`sample-content/`](sample-content/) into `content/` and edit it. There is one
   example each for games, tools/assets, 3D art and experiments.
2. Give the file a unique lowercase, hyphenated name such as `my-game.md`. The filename becomes the
   URL slug unless you set `slug` in the frontmatter; slugs must be unique across all content files.
3. Put images, GLBs and demos in `public/` and reference them by path relative to `public/`. Replace
   the example text and uncomment only the fields you need.
4. Commit and push. GitHub Actions rebuilds and publishes the site.

Examples in `sample-content/` are not shown on the site until copied into `content/`. Experiment
entries are only visible when `playground` is enabled in the site settings.

### Frontmatter

| Field | Notes |
|---|---|
| `title`, `summary` | Required |
| `type` | `game`, `tool`, `art` or `experiment` — decides which page lists it |
| `featured`, `order` | Featured items appear on the homepage; lower `order` shows first |
| `year`, `status`, `platforms`, `engine`, `tools`, `tags` | Metadata. Status: Released, In development, Prototype, Experiment, Archived |
| `cover` | Thumbnail, e.g. `images/railrush/cover.webp`. Also the fallback for 3D and demos |
| `gallery` | List of extra screenshots |
| `video` | YouTube URL (embedded via youtube-nocookie) |
| `slides` | Optional ordered list of image and YouTube video slides for games and tools; overrides their `cover`, `video` and `gallery` in the carousel |
| `links` | List of `label` / `url` (Google Play, itch.io, Steam, Asset Store…) |
| `model` | `art` only: GLB path, e.g. `models/vehicle-001.glb`. Without it a placeholder shape is shown |
| `modelInfo` | `art` only: key/value pairs shown in the viewer panel (triangles, textures…) |
| `demo` | `url` of a web build in `public/demos/<name>/index.html`, plus `controls` and `note`; playable games and experiments can use it |

The Markdown body below the frontmatter becomes the case study. For 3D art, the body, links and
gallery images appear alongside the selected model in the 3D gallery rather than on a separate page.

### Game and asset carousel

Without `slides`, the carousel uses `video`, `cover`, then `gallery`, when provided. For full control
over the order or multiple videos, add `slides` to the frontmatter. Keep `cover` for the project card:

```yaml
cover: images/my-game/cover.webp
slides:
  - type: image
    src: images/my-game/cover.webp
    alt: The game's main menu
  - type: video
    src: https://www.youtube.com/watch?v=VIDEO_ID
  - type: image
    src: images/my-game/gameplay.webp
    alt: A train crossing a bridge in the game
```

Video slides use YouTube URLs. Each image needs descriptive `alt` text. Videos load only when their
slide is selected, and the carousel does not advance automatically.

### 3D models

Export GLB, compressed with Draco or Meshopt (`gltf-transform optimize in.glb out.glb`). Models are
scaled to fit and placed on the floor automatically, so no per-model setup is needed. The selected
model loads automatically when the 3D gallery opens; the other models load only when selected.

## Site settings

[`src/site.ts`](src/site.ts) holds the email, social links and skills. Links marked `PLACEHOLDER` need
real values. Replace `public/resume/Akash-Resume.pdf` with your resume.

### Show or hide sections

In `src/site.ts`, set a section under `sections` to `false` to hide it, for example:

```ts
sections: {
  work: true,
  art: true,
  playground: false,
  about: true,
  contact: true,
},
```

Disabled sections are removed from the homepage and navigation. Their page and project URLs redirect
to the homepage. This is a display setting, not privacy protection: project content remains in the
site's build. Set the value back to `true` to show the section again and rebuild or redeploy the site.

## Deploying to GitHub Pages

1. Create a repository and push this folder to its `main` branch.
2. In the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes on every push.

The build uses relative paths and hash routing (`/#/work`), so it works at `user.github.io/repo/` or on a
custom domain without extra configuration.
