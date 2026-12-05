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
3. Put preview images, free-to-publish GLBs and demos in `public/`; keep paid GLBs in
   `public/models-private/` and reference paths relative to `public/`. Replace the example text and
   uncomment only the fields you need.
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
| `modelAccess` | `art` only: `free` loads the GLB in Three.js; `paid` (default) shows `video`, `cover`, or `gallery` media instead |
| `model` | `art` only: GLB path, e.g. `models/vehicle-001.glb`; used only when `modelAccess: free` |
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
slide is selected, and the carousel does not advance automatically. To start at a specific time, use
seconds in the URL, for example `https://www.youtube.com/watch?v=VIDEO_ID&t=490s`.

### 3D art model visibility

Set `modelAccess` in each art Markdown file:

```yaml
# Free to publish: the visitor gets the actual model and can download/extract it.
modelAccess: free
model: models/my-free-model.glb

# Paid / not for redistribution: only show media, never load the model in the viewer.
modelAccess: paid
cover: images/my-model/preview.webp
video: https://www.youtube.com/watch?v=YOUR_VIDEO_ID
gallery: [images/my-model/detail.webp]
```

`modelAccess` defaults to `paid` when omitted. `paid` entries use the project's `slides`, or fall back
to `video`, `cover`, and `gallery` in that order. Production builds remove paid model files from
`dist`; keep paid source models under the Git-ignored `public/models-private/` folder. Do not commit
paid models to a public GitHub repository or put them in another public folder: the ignore rule and
build cleanup do not hide files committed to Git. Any model marked `free` is public and downloadable.

## Site settings

[`src/site.ts`](src/site.ts) holds the email, social links, skills, profile photo path and work
experience. Links marked `PLACEHOLDER` need real values. To show a portrait, put the image in `public/`
(for example `public/images/about/portrait.webp`) and set `profilePhoto` to
`images/about/portrait.webp`. Add work-history entries to `experience` with the company, role, period
and contribution bullet points; optionally add a link to a contribution or a `projectUrl` to link to
a project. The experience section is hidden when the list is empty. Replace
`public/resume/Akash-Resume.pdf` with your resume.

The Contact link scrolls to the homepage contact section, which displays `email` as text and links to
the LinkedIn entry in `social`; it does not open an email application.

```ts
profilePhoto: 'images/about/portrait.webp',
experience: [
  {
    company: 'Company name',
    role: 'Your role',
    period: '2022–2024',
    contributions: [
      'Contribution or result',
      { text: 'Another contribution', link: { label: 'View example', url: 'https://example.com' } },
    ],
    projectUrl: 'https://example.com/project', // optional
  },
],
```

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
