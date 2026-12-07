import fs from "node:fs";
import path from "node:path";
import { renderMarkdown, type Heading } from "./markdown";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  category: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string; headings: Heading[] };

/** Parses a simple YAML-style front matter block (key: value, and [a, b] lists). */
function parseFrontMatter(src: string): { data: Record<string, string | string[]>; body: string } {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(src.replace(/\r\n/g, "\n"));
  if (!match) return { data: {}, body: src };
  const data: Record<string, string | string[]> = {};
  for (const line of match[1].split("\n")) {
    const kv = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const [, key, rawValue] = kv;
    const value = rawValue.trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: match[2] };
}

const str = (v: string | string[] | undefined, fallback = "") =>
  typeof v === "string" ? v : fallback;

function readPostFile(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const src = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, body } = parseFrontMatter(src);
  const words = body.split(/\s+/).filter(Boolean).length;
  const { html, headings } = renderMarkdown(body);
  return {
    slug,
    title: str(data.title, slug),
    description: str(data.description),
    date: str(data.date),
    updated: str(data.updated) || undefined,
    category: str(data.category, "Notes"),
    tags: Array.isArray(data.tags) ? data.tags : [],
    draft: str(data.draft) === "true",
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
    headings,
  };
}

function allPostFiles(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
}

const byDateDesc = (a: PostMeta, b: PostMeta) => (a.date < b.date ? 1 : -1);

function toMeta(post: Post): PostMeta {
  const { html: _html, headings: _headings, ...meta } = post;
  return meta;
}

/** Every post, drafts included (drafts are listed as "coming soon"). */
export function getAllPosts(): PostMeta[] {
  return allPostFiles().map(readPostFile).map(toMeta).sort(byDateDesc);
}

/** Only posts with `draft: false` — these get their own page and sitemap entry. */
export function getPublishedPosts(): PostMeta[] {
  return getAllPosts().filter((p) => !p.draft);
}

export function getPost(slug: string): Post | null {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !allPostFiles().includes(file)) return null;
  const post = readPostFile(file);
  return post.draft ? null : post;
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
