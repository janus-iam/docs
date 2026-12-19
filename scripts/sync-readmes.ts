import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readmeProjects } from './readme-projects';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generated = path.join(root, '.generated/docs');
const assets = path.join(root, 'public/projects');
const assetExtensions = /\.(?:svg|png|jpe?g|gif|webp|avif|ico|pdf|mp4|webm|woff2?)$/i;
const remoteFiles = new Map<string, Buffer>();

async function exists(file: string) {
  try { await fs.access(file); return true; } catch { return false; }
}

async function writeChanged(file: string, data: string | Buffer) {
  const bytes = Buffer.isBuffer(data) ? data : Buffer.from(data);
  if (await exists(file) && (await fs.readFile(file)).equals(bytes)) return;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, bytes);
}

async function copyTree(source: string, destination: string, files: Set<string>) {
  for (const entry of await fs.readdir(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) await copyTree(from, to, files);
    else if (entry.isFile()) {
      if (readmeProjects.some((project) => to === path.join(generated, project.slug, 'index.mdx'))) continue;
      files.add(to);
      await writeChanged(to, await fs.readFile(from));
    }
  }
}

type Project = (typeof readmeProjects)[number];

async function projectFile(project: Project, relative: string) {
  const directory = path.resolve(root, '..', project.directory);
  const file = path.resolve(directory, relative);
  if (file !== directory && !file.startsWith(directory + path.sep)) {
    throw new Error(`Invalid path in ${project.repository} README: ${relative}`);
  }
  if (await exists(file)) return fs.readFile(file);
  if (await exists(directory)) {
    throw new Error(`Missing ${relative} in local project ${project.directory}`);
  }
  // Standalone builds can fetch the same files from the configured repository.
  const url = `https://raw.githubusercontent.com/janus-iam/${project.repository}/${project.ref}/${relative.split('/').map(encodeURIComponent).join('/')}`;
  const cached = remoteFiles.get(url);
  if (cached) return cached;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not fetch ${url}: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  remoteFiles.set(url, bytes);
  return bytes;
}

async function rewriteLinks(markdown: string, project: Project, used: Set<string>) {
  const replacements = [...markdown.matchAll(/(!?\[[^\]\n]*\]\()([^\s)]+)([^\n)]*\))|(<img\b[^>]*?\bsrc=["'])([^"']+)(["'])|(^\s*\[[^\]\n]+\]:\s*)([^\s]+)()/gm)];
  for (const match of replacements.reverse()) {
    const target = match[2] ?? match[5] ?? match[8];
    const prefix = match[1] ?? match[4] ?? match[7];
    if (!target || !prefix) continue;
    if (/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(target)) continue;
    const parts = /^([^?#]*)(.*)$/.exec(target);
    const pathname = parts?.[1];
    const suffix = parts?.[2] ?? '';
    if (!pathname) continue;
    const relative = path.posix.normalize(decodeURIComponent(pathname));
    if (!relative || relative.startsWith('../') || relative === '..') {
      throw new Error(`Invalid link in ${project.repository} README: ${target}`);
    }
    let replacement: string;
    if (assetExtensions.test(relative) || match[1]?.startsWith('!') || match[4]) {
      const destination = path.join(assets, project.repository, relative);
      await writeChanged(destination, await projectFile(project, relative));
      used.add(destination);
      replacement = `/projects/${project.repository}/${relative.split('/').map(encodeURIComponent).join('/')}${suffix}`;
    } else {
      const page = readmeProjects.find((item) => item.repository === project.repository && /^(?:README\.md)?$/i.test(relative));
      replacement = page
        ? `/docs/${page.slug}${suffix}`
        : `https://github.com/janus-iam/${project.repository}/blob/${project.ref}/${relative.split('/').map(encodeURIComponent).join('/')}${suffix}`;
    }
    const start = match.index! + prefix.length;
    markdown = markdown.slice(0, start) + replacement + markdown.slice(start + target.length);
  }
  return markdown;
}

export async function syncReadmes() {
  await fs.mkdir(generated, { recursive: true });
  const generatedFiles = new Set<string>();
  await copyTree(path.join(root, 'content/docs'), generated, generatedFiles);
  const used = new Set<string>();
  for (const project of readmeProjects) {
    const readme = (await projectFile(project, 'README.md')).toString('utf8');
    const meta = JSON.parse(await fs.readFile(path.join(root, 'content/docs', project.slug, 'meta.json'), 'utf8'));
    // The page header already displays the title.
    const body = await rewriteLinks(readme.replace(/^# [^\n]*\n+/, ''), project, used);
    const frontmatter = `---\ntitle: ${JSON.stringify(meta.title)}\ndescription: ${JSON.stringify(meta.description)}\n---\n\n`;
    const destination = path.join(generated, project.slug, 'index.mdx');
    generatedFiles.add(destination);
    await writeChanged(destination, frontmatter + body);
  }
  const pageManifest = path.join(root, '.generated/pages.json');
  const oldPages: string[] = await exists(pageManifest) ? JSON.parse(await fs.readFile(pageManifest, 'utf8')) : [];
  for (const file of oldPages) {
    if (file.startsWith(generated + path.sep) && !generatedFiles.has(file)) await fs.rm(file, { force: true });
  }
  await writeChanged(pageManifest, JSON.stringify([...generatedFiles]));
  // Remove assets from previous runs when their README references disappear.
  const manifest = path.join(root, '.generated/assets.json');
  const previous: string[] = await exists(manifest) ? JSON.parse(await fs.readFile(manifest, 'utf8')) : [];
  for (const file of previous) {
    if (file.startsWith(assets + path.sep) && !used.has(file)) await fs.rm(file, { force: true });
  }
  await writeChanged(manifest, JSON.stringify([...used]));
}

if (import.meta.main) await syncReadmes();
