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
        <h1 className="hero__title">Frank Kidd</h1>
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
