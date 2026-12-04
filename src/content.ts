import { parse } from 'yaml';

export type ProjectType = 'game' | 'tool' | 'art' | 'experiment';
export type ModelAccess = 'free' | 'paid';
export type ProjectSlide =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string };

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  summary: string;
  year?: number | string;
  status?: string;
  platforms: string[];
  engine?: string;
  tools: string[];
  tags: string[];
  featured: boolean;
  order: number;
  cover?: string;
  gallery: string[];
  video?: string;
  slides?: ProjectSlide[];
  links: { label: string; url: string }[];
  model?: string;
  modelAccess: ModelAccess;
  modelInfo: Record<string, string>;
  demo?: { url: string; controls?: string; note?: string };
  body: string;
}

const files = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const arr = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []);

function parseSlides(value: unknown, path: string): ProjectSlide[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`[content] ${path}: slides must be a non-empty list.`);
  }
  return value.map((slide: unknown, index: number) => {
    if (!slide || typeof slide !== 'object') {
      throw new Error(`[content] ${path}: slide ${index + 1} must be an object.`);
    }
    const item = slide as Record<string, unknown>;
    if ((item.type !== 'image' && item.type !== 'video') || typeof item.src !== 'string' || !item.src.trim()) {
      throw new Error(`[content] ${path}: slide ${index + 1} needs a type (image or video) and src.`);
    }
    if (item.type === 'image') {
      if (typeof item.alt !== 'string' || !item.alt.trim()) {
        throw new Error(`[content] ${path}: image slide ${index + 1} needs descriptive alt text.`);
      }
      return { type: 'image', src: item.src, alt: item.alt };
    }
    return { type: 'video', src: item.src };
  });
}

function parseFile(path: string, raw: string): Project | null {
  const m = raw.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) {
    console.warn(`[content] ${path} has no frontmatter, skipped`);
    return null;
  }
  const d = (parse(m[1]) ?? {}) as Record<string, any>;
  const slug = String(d.slug ?? path.split('/').pop()!.replace(/\.md$/, ''));
  const modelAccess = d.modelAccess ?? 'paid';
  if (modelAccess !== 'free' && modelAccess !== 'paid') {
    throw new Error(`[content] ${path}: modelAccess must be "free" or "paid".`);
  }
  if (d.type === 'art' && modelAccess === 'free' && !d.model) {
    console.warn(`[content] ${path}: modelAccess is free but no model path is set; showing media instead.`);
  }
  return {
    slug,
    title: String(d.title ?? slug),
    type: d.type ?? 'game',
    summary: String(d.summary ?? ''),
    year: d.year,
    status: d.status,
    platforms: arr(d.platforms),
    engine: d.engine,
    tools: arr(d.tools),
    tags: arr(d.tags),
    featured: Boolean(d.featured),
    order: Number(d.order ?? 100),
    cover: d.cover,
    gallery: arr(d.gallery),
    video: d.video,
    slides: parseSlides(d.slides, path),
    links: Array.isArray(d.links) ? d.links : [],
    model: modelAccess === 'free' ? d.model : undefined,
    modelAccess,
    modelInfo: d.modelInfo ?? {},
    demo: d.demo,
    body: m[2].trim(),
  };
}

export const projects: Project[] = Object.entries(files)
  .map(([p, r]) => parseFile(p, r))
  .filter((p): p is Project => p !== null)
  .sort((a, b) => a.order - b.order || String(b.year).localeCompare(String(a.year)));

export const byType = (t: ProjectType) => projects.filter((p) => p.type === t);
export const bySlug = (s: string) => projects.find((p) => p.slug === s);

export const typeLabel: Record<ProjectType, string> = {
  game: 'Game',
  tool: 'Tool / Asset',
  art: '3D Art',
  experiment: 'Experiment',
};
