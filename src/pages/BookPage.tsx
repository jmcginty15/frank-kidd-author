import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ExternalLink,
  Headphones,
  ShoppingCart,
} from "lucide-react";
import { getBookBySlug } from "../data/books";
import type { BookLink, BookTheme } from "../data/books";
import { SITE_URL, AUTHOR_NAME } from "../data/seo";
import "./BookPage.css";

const DEFAULT_THEME: BookTheme = {
  "--color-bg": "#0d0b09",
  "--color-bg-alt": "#1a1611",
  "--color-bg-card": "#1e1a14",
  "--color-surface": "#2a2318",
  "--color-border": "#3d3226",
  "--color-text": "#e8dfd4",
  "--color-text-muted": "#a89a8a",
  "--color-accent": "#c8944a",
  "--color-accent-hover": "#daa860",
  "--color-accent-dark": "#a07236",
  "--color-on-accent": "#0d0b09",
  "--color-accent-2": "#c8944a",
  "--color-accent-2-muted": "#a07236",
};

function applyTheme(theme: BookTheme) {
  const root = document.documentElement;
  for (const [prop, value] of Object.entries(theme)) {
    root.style.setProperty(prop, value);
  }
}

function AppleIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function AudibleIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.008 17.362L24 9.885v2.028l-11.992 7.509L0 11.912V9.886l12.008 7.477zm0-9.378c-2.709 0-5.085 1.363-6.448 3.47.111-.111.175-.175.286-.254 3.374-2.804 8.237-2.17 10.883 1.362l1.758-1.124c-1.394-2.044-3.786-3.454-6.48-3.454m0 3.47a4.392 4.392 0 0 0-3.548 1.821 3.597 3.597 0 0 1 2.139-.697c1.299 0 2.455.666 3.232 1.79l1.679-1.045c-.729-1.157-2.028-1.87-3.501-1.87M3.897 8.412c4.943-3.897 11.929-2.836 15.652 2.344l.031.032 1.822-1.125a11.214 11.214 0 0 0-9.394-5.085c-3.897 0-7.366 1.996-9.394 5.085.364-.412.824-.903 1.283-1.251" />
    </svg>
  );
}

function LinkIcon({ type }: { type: BookLink["icon"] }) {
  switch (type) {
    case "headphones":
      return <Headphones size={16} />;
    case "cart":
      return <ShoppingCart size={16} />;
    case "apple":
      return <AppleIcon />;
    case "audible":
      return <AudibleIcon />;
    default:
      return <ExternalLink size={16} />;
  }
}

export default function BookPage() {
  const { slug } = useParams();
  const book = getBookBySlug(slug ?? "");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (book?.theme) {
      applyTheme(book.theme);
    }
    return () => applyTheme(DEFAULT_THEME);
  }, [book]);

  if (!book) {
    return (
      <div className="bookpage__not-found">
        <h2>Book not found</h2>
        <Link to="/">Go back home</Link>
      </div>
    );
  }

  const pageTitle = `${book.title} by ${AUTHOR_NAME}`;
  const pageUrl = `${SITE_URL}/book/${book.slug}`;
  const coverUrl = `${SITE_URL}${book.cover}`;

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
    workExample: book.links.map((link) => ({
      "@type": "Book",
      bookFormat:
        link.icon === "headphones" ||
        link.icon === "apple" ||
        link.icon === "audible"
          ? "https://schema.org/AudiobookFormat"
          : "https://schema.org/EBook",
      potentialAction: {
        "@type": "BuyAction",
        target: link.url,
      },
    })),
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
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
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

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={book.description} />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="book" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={book.description} />
        <meta property="og:image" content={coverUrl} />
        <meta property="og:site_name" content={AUTHOR_NAME} />
        <meta property="og:locale" content="en_US" />
        <meta property="book:author" content={AUTHOR_NAME} />
        <meta property="book:tag" content={book.genre} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={book.description} />
        <meta name="twitter:image" content={coverUrl} />

        <script type="application/ld+json">{JSON.stringify(bookSchema)}</script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <article className="bookpage">
        <div className="bookpage__container">
          <Link to="/#books" className="bookpage__back">
            <ArrowLeft size={18} />
            All Books
          </Link>

          <div className="bookpage__layout">
            <div className="bookpage__cover-wrap">
              <img
                src={book.cover}
                alt={`${book.title} book cover`}
                className="bookpage__cover"
                decoding="async"
              />
            </div>

            <div className="bookpage__content">
              <span className="bookpage__genre">{book.genre}</span>
              <h1 className="bookpage__title">{book.title}</h1>
              <p className="bookpage__tagline">{book.tagline}</p>
              <p className="bookpage__author">by Frank Kidd</p>

              <div className="bookpage__blurb">
                {book.blurb.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="bookpage__actions">
                {book.links
                  .filter(
                    (link) => !(book.audiobook && link.icon === "headphones"),
                  )
                  .map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      className="bookpage__btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkIcon type={link.icon} />
                      {link.label}
                    </a>
                  ))}
                {book.audiobookComingSoon && (
                  <span className="bookpage__coming-soon">
                    <Headphones size={16} />
                    Audiobook Coming Soon
                  </span>
                )}
              </div>

              {book.audiobook && (
                <div className="bookpage__audiobook">
                  <a
                    href={book.audiobook.links[0]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bookpage__audiobook-link"
                  >
                    <img
                      src={book.audiobook.cover}
                      alt={`${book.title} audiobook cover`}
                      className="bookpage__audiobook-cover"
                      decoding="async"
                    />
                  </a>
                  <div className="bookpage__audiobook-info">
                    <span className="bookpage__audiobook-label">
                      Also Available in Audio Format
                    </span>
                    <div className="bookpage__audiobook-buttons">
                      {book.audiobook.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bookpage__btn"
                        >
                          <LinkIcon type={link.icon} />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
