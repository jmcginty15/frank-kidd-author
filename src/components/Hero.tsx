import "./Hero.css";

const collageImages = [
  "/images/collage/fka-bear.webp",
  "/images/collage/fka-helicopter.webp",
  "/images/collage/fka-knight.webp",
  "/images/collage/fka-sixgun.webp",
  "/images/collage/fka-steppe.webp",
  "/images/collage/fka-gunfight.webp",
  "/images/collage/fka-river.webp",
  "/images/collage/fka-buffalo-hunt.webp",
  "/images/collage/fka-conquistador.webp",
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__collage" aria-hidden="true">
        {collageImages.map((src, i) => (
          <div
            key={src}
            className={`hero__collage-cell hero__collage-cell--${i + 1}`}
          >
            <img src={src} alt="" decoding="async" />
          </div>
        ))}
      </div>
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__tagline">
          Adventure &amp; Romance in the Pulp Tradition
        </p>
        <h1 className="hero__title">
          <span className="hero__title-text">Frank Kidd</span>
          <svg
            className="hero__title-svg"
            viewBox="0 0 600 120"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="hero-title-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e8dfd4" />
                <stop offset="100%" stopColor="#c8944a" />
              </linearGradient>
            </defs>
            <text
              x="300"
              y="60"
              textAnchor="middle"
              dominantBaseline="central"
              fill="url(#hero-title-gradient)"
            >
              Frank Kidd
            </text>
          </svg>
        </h1>
        <p className="hero__subtitle">
          Author &amp; Screenwriter — Westerns, Military Thrillers, and
          Historical Adventure
        </p>
        <div className="hero__actions">
          <a href="#books" className="hero__btn hero__btn--primary">
            Explore the Books
          </a>
          <a
            href="https://blog.pulpwest.com/"
            className="hero__btn hero__btn--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Pulp West
          </a>
        </div>
      </div>
      <div className="hero__scroll-hint">
        <span />
      </div>
    </section>
  );
}
