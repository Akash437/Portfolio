import { readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const publicRoot = path.join(root, 'public');
const distRoot = path.join(root, 'dist');

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(entryPath);
    return entry.isFile() && entry.name.endsWith('.md') ? [entryPath] : [];
  }));
  return files.flat();
}

for (const file of await markdownFiles(contentRoot)) {
  const raw = await readFile(file, 'utf8');
  const frontmatter = raw.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatter) continue;

  const data = parse(frontmatter[1]) ?? {};
  const modelPath = typeof data.model === 'string' ? data.model.trim() : '';
  if (data.type !== 'art' || data.modelAccess === 'free' || !modelPath || /^(https?:)?\/\//i.test(modelPath)) continue;

  const sourcePath = path.resolve(publicRoot, modelPath.replace(/^[/\\]+/, ''));
  const relativePath = path.relative(publicRoot, sourcePath);
  if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    throw new Error(`[build] ${path.relative(root, file)}: model path must stay inside public/.`);
  }

  const outputPath = path.resolve(distRoot, relativePath);
  await rm(outputPath, { force: true });
  console.log(`[build] Removed paid model from output: ${path.relative(root, outputPath)}`);
}

await rm(path.join(distRoot, 'models-private'), { recursive: true, force: true });
