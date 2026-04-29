import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { books } from "../src/data/books";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  AUTHOR_NAME,
  OG_IMAGE,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  SOCIAL_LINKS,
} from "../src/data/seo";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "../dist");
const templatePath = resolve(distDir, "index.html");

const SEO_START = "<!--SEO_HEAD_START-->";
const SEO_END = "<!--SEO_HEAD_END-->";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

interface RouteSeo {
  outputPath: string; // e.g. "index.html" or "book/medicine-woman/index.html"
  url: string;
  title: string;
  description: string;
  ogType: "website" | "book" | "article";
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  extraOg?: Array<[string, string]>;
  jsonLd: object[];
  noindex?: boolean;
}

function buildSeoHead(route: RouteSeo): string {
  const lines: string[] = [];
  lines.push(`<title>${escapeHtml(route.title)}</title>`);
  lines.push(
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  );
  lines.push(`<meta name="author" content="${escapeAttr(AUTHOR_NAME)}" />`);
  lines.push(`<link rel="canonical" href="${escapeAttr(route.url)}" />`);
  if (route.noindex) {
    lines.push(`<meta name="robots" content="noindex" />`);
  }
  lines.push(`<meta property="og:type" content="${route.ogType}" />`);
  lines.push(`<meta property="og:url" content="${escapeAttr(route.url)}" />`);
  lines.push(
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
  );
  lines.push(
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
  );
  lines.push(
    `<meta property="og:image" content="${escapeAttr(route.image)}" />`,
  );
  if (route.imageWidth && route.imageHeight) {
    lines.push(
      `<meta property="og:image:width" content="${route.imageWidth}" />`,
    );
    lines.push(
      `<meta property="og:image:height" content="${route.imageHeight}" />`,
    );
  }
  lines.push(
    `<meta property="og:site_name" content="${escapeAttr(AUTHOR_NAME)}" />`,
  );
  lines.push(`<meta property="og:locale" content="en_US" />`);
  if (route.extraOg) {
    for (const [key, value] of route.extraOg) {
      lines.push(
        `<meta property="${escapeAttr(key)}" content="${escapeAttr(value)}" />`,
      );
    }
  }
  lines.push(`<meta name="twitter:card" content="summary_large_image" />`);
  lines.push(
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
  );
  lines.push(
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
  );
  lines.push(
    `<meta name="twitter:image" content="${escapeAttr(route.image)}" />`,
  );
  for (const schema of route.jsonLd) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    );
  }
  return lines.map((l) => `    ${l}`).join("\n");
}

function injectSeo(template: string, head: string): string {
  const startIdx = template.indexOf(SEO_START);
  const endIdx = template.indexOf(SEO_END);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error(
      `Template is missing ${SEO_START} / ${SEO_END} markers. ` +
        "Check index.html.",
    );
  }
  const before = template.slice(0, startIdx + SEO_START.length);
  const after = template.slice(endIdx);
  return `${before}\n${head}\n    ${after}`;
}

function writeRoute(template: string, route: RouteSeo): void {
  const html = injectSeo(template, buildSeoHead(route));
  const outFile = resolve(distDir, route.outputPath);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, "utf-8");
  console.log(`  ✓ ${route.outputPath}`);
}

function buildRoutes(): RouteSeo[] {
  const homeJsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: AUTHOR_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
      jobTitle: "Author & Screenwriter",
      description:
        "Frank Kidd is an author and screenwriter living in Missouri. He writes across genres, but specializes in westerns and historical adventure.",
      sameAs: SOCIAL_LINKS,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Books by Frank Kidd",
      itemListElement: books.map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/book/${book.slug}`,
        name: book.title,
      })),
    },
  ];

  const home: RouteSeo = {
    outputPath: "index.html",
    url: `${SITE_URL}/`,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    ogType: "website",
    image: OG_IMAGE,
    imageWidth: OG_IMAGE_WIDTH,
    imageHeight: OG_IMAGE_HEIGHT,
    jsonLd: homeJsonLd,
  };

  const bookRoutes: RouteSeo[] = books.map((book) => {
    const pageUrl = `${SITE_URL}/book/${book.slug}`;
    const coverUrl = `${SITE_URL}${book.cover}`;
    const title = `${book.title} by ${AUTHOR_NAME}`;

    const bookSchema = {
      "@context": "https://schema.org",
      "@type": "Book",
      name: book.title,
      description: book.description,
      genre: book.genre,
      image: coverUrl,
      url: pageUrl,
      inLanguage: "en-US",
      author: {
        "@type": "Person",
        name: AUTHOR_NAME,
        url: SITE_URL,
      },
      offers: book.links.map((link) => ({
        "@type": "Offer",
        url: link.url,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: link.label },
      })),
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Books",
          item: `${SITE_URL}/#books`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: book.title,
          item: pageUrl,
        },
      ],
    };

    return {
      outputPath: `book/${book.slug}/index.html`,
      url: pageUrl,
      title,
      description: book.description,
      ogType: "book",
      image: coverUrl,
      extraOg: [
        ["book:author", AUTHOR_NAME],
        ["book:tag", book.genre],
      ],
      jsonLd: [bookSchema, breadcrumbSchema],
    };
  });

  return [home, ...bookRoutes];
}

function main(): void {
  console.log("Prerendering per-route SEO meta tags...");
  const template = readFileSync(templatePath, "utf-8");
  const routes = buildRoutes();
  for (const route of routes) {
    writeRoute(template, route);
  }
  console.log(`Done. Prerendered ${routes.length} route(s).`);
}

main();
