import fs from "node:fs";
import path from "node:path";
import { DateTime } from "luxon";

const WORDS_PER_MINUTE = 200;
const IMAGE_WIDTHS = [480, 768, 1200];

function stripTags(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function truncate(text, max) {
  const clean = String(text || "").trim();
  if (clean.length <= max) return clean;
  const window = clean.slice(0, max);
  const sentenceEnd = Math.max(
    window.lastIndexOf(". "),
    window.lastIndexOf("! "),
    window.lastIndexOf("? ")
  );
  if (sentenceEnd > max * 0.5) return window.slice(0, sentenceEnd + 1);
  const lastSpace = window.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? window.slice(0, lastSpace) : window;
  return base.replace(/[.,;:!?¡¿]+$/, "") + "…";
}

/* Primera imagen del artículo, normalizada a ruta absoluta del sitio
   y con las variantes responsive que existan en disco. */
function firstImage(html) {
  const match = String(html || "").match(/<img[^>]+src=["']([^"']+)["']/i);
  if (!match) return null;
  const asset = match[1].match(/assets\/.+$/);
  if (!asset) return null;
  const url = "/" + asset[0];
  const file = path.join(process.cwd(), url);
  const ext = path.extname(file);
  const base = file.slice(0, -ext.length);
  const urlBase = url.slice(0, -ext.length);
  const srcset = IMAGE_WIDTHS
    .filter((w) => fs.existsSync(`${base}-${w}w.webp`))
    .map((w) => `${urlBase}-${w}w.webp ${w}w`)
    .join(", ");
  return { url, srcset };
}

/* Resumen: front matter si existe, si no el primer párrafo con texto
   (ignorando los blockquotes, que suelen ser diálogo). */
function summarize(html, data) {
  const explicit = data && (data.description || data.resum);
  if (explicit) return String(explicit);
  const withoutQuotes = String(html || "").replace(/<blockquote[\s\S]*?<\/blockquote>/gi, " ");
  const paragraphs = [...withoutQuotes.matchAll(/<p>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]));
  const candidate = paragraphs.find((t) => t.length > 40) || stripTags(withoutQuotes);
  return truncate(candidate, 200);
}

function readingMinutes(html) {
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export default function(eleventyConfig) {
  eleventyConfig.setUseGitIgnore(false);
  eleventyConfig.ignores.add("node_modules/**");
  eleventyConfig.ignores.add(".git/**");
  eleventyConfig.ignores.add("_site/**");
  eleventyConfig.ignores.add(".opencode/**");
  eleventyConfig.ignores.add("package.json");
  eleventyConfig.ignores.add("package-lock.json");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("favicon_io");
  eleventyConfig.addGlobalData("buildId", () =>
    (process.env.GITHUB_SHA || Date.now().toString(36)).slice(0, 8)
  );
  eleventyConfig.addPassthroughCopy("index.html");
  eleventyConfig.addPassthroughCopy("blog/**/*.html");
  eleventyConfig.ignores.add("templates/**");

  eleventyConfig.addCollection("articlePosts", (collectionsApi) => {
    try {
      return collectionsApi.getFilteredByGlob("articles/*.md").slice();
    } catch (e) {
      return [];
    }
  });

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value, null, 4));
  eleventyConfig.addFilter("readingMinutes", readingMinutes);
  eleventyConfig.addFilter("xmlEscape", (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;")
  );
  eleventyConfig.addFilter("rssDate", (value) => {
    const dt = DateTime.fromISO(String(value), { zone: "UTC" });
    return dt.isValid ? dt.toRFC2822() : "";
  });

  eleventyConfig.addFilter("mergeBlogData", (existing, posts, blog) => {
    const generated = (posts || [])
      .filter((p) => {
        const b = p?.data?.blog;
        if (b) return b === blog;
        return false;
        // fallback to path
        return blog === 'essencia'
          ? (p.inputPath || '').includes('essencia')
          : (p.inputPath || '').includes('disco');
      })
      .map((p) => {
        const html =
          p.templateContent ||
          (typeof p.content === 'string' ? p.content : '') ||
          '';
        const image = firstImage(html);
        const url = p.url || '';
        return {
          titulo: p.data.title,
          fecha: p.date instanceof Date ? p.date.toISOString().slice(0, 10) : String(p.data.date),
          url,
          categoria: p.data.category || 'General',
          resumen: summarize(html, p.data),
          imatge: image ? image.url : '',
          srcset: image ? image.srcset : '',
          minuts: readingMinutes(html),
        };
      });

    const byTitle = new Map();
    for (const e of (existing || [])) {
      byTitle.set(e.titulo, e);
    }
    for (const g of generated) {
      byTitle.set(g.titulo, g);
    }
    const result = [...byTitle.values()].sort((a, b) =>
      String(b.fecha).localeCompare(String(a.fecha))
    );
    return result;
  });
  eleventyConfig.ignores.add("update_post.py");
  eleventyConfig.ignores.add("tools/**");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("AGENTS.md");
  // articles are processed, not ignored

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    const dt = DateTime.fromJSDate(dateObj);
    const months = ['gener','febrer','març','abril','maig','juny','juliol','agost','setembre','octubre','novembre','desembre'];
    return `${dt.day} de ${months[dt.month - 1]} de ${dt.year}`;
  });

  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return DateTime.fromJSDate(dateObj).toISODate();
  });

  eleventyConfig.addFilter("blogBackLink", (blog) => {
    return `/blog/${blog}/`;
  });

  /* Anterior (més antic) i següent (més nou) respecte de l'article actual. */
  eleventyConfig.addFilter("prevNext", (collection, url) => {
    const posts = [...(collection || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
    const index = posts.findIndex((p) => p.url === url);
    if (index === -1) return { prev: null, next: null };
    const brief = (p) => p ? { titulo: p.data.title, url: p.url } : null;
    return {
      prev: brief(posts[index - 1]),
      next: brief(posts[index + 1]),
    };
  });

  eleventyConfig.addTransform("articlePostProcess", (content, outputPath) => {
    if (outputPath && outputPath.endsWith(".html")) {
      content = content.replace(/(<div class="article-content">)([\s\S]*?)(<\/div>)/g, (match, open, inner, close) => {
        let t = inner;
        t = t.replace(/<h([1-6])>(.*?)<\/h\1>/gs, '<h$1 class="article-heading article-heading--$1">$2</h$1>');
        t = t.replace(/<blockquote>/g, '<blockquote class="article-blockquote">');
        t = t.replace(/<strong>/g, '<strong class="article-strong">');
        t = t.replace(/<em>/g, '<em class="article-em">');
        t = t.replace(/(<a\s)(?![^>]*class=)/g, '$1class="article-link" ');
        t = t.replace(/(<img\s)(?![^>]*class=)/g, '$1class="article-image" ');
        t = t.replace(/<img /g, '<img loading="lazy" decoding="async" ');
        // Las leyendas de imagen son cursivas justo después de la imagen,
        // en el mismo párrafo o en el siguiente
        t = t.replace(
          /(<img[^>]*>(?:\s*<\/p>\s*<p>)?\s*)<em class="article-em">([\s\S]*?)<\/em>/g,
          '$1<span class="article-caption">$2</span>'
        );
        return open + t + close;
      });
    }
    return content;
  });

  return {
    dir: {
      input: ".",
      includes: "templates",
      layouts: "templates",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}