import { Helmet } from "react-helmet-async";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, OG_IMAGE } from "../data/seo";
import Hero from "../components/Hero";
import Books from "../components/Books";
import About from "../components/About";

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>{SITE_NAME}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={SITE_NAME} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:site_name" content="Frank Kidd" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_NAME} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Frank Kidd",
            url: SITE_URL,
            description: SITE_DESCRIPTION,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Frank Kidd",
            url: SITE_URL,
            jobTitle: "Author & Screenwriter",
            description:
              "Frank Kidd is an author and screenwriter living in Missouri. He writes across genres, but specializes in westerns and historical adventure.",
            sameAs: [
              "https://substack.com/@frankkidd",
              "https://blog.pulpwest.com/",
            ],
          })}
        </script>
      </Helmet>
      <Hero />
      <Books />
      <About />
    </>
  );
}
