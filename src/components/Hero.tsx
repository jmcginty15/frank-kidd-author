import "./Hero.css";

const collageImages = [
  { src: "/images/collage/fka-bear.webp", alt: "Bear encounter" },
  { src: "/images/collage/fka-helicopter.webp", alt: "Helicopter operation" },
  { src: "/images/collage/fka-knight.webp", alt: "Knight in battle" },
  { src: "/images/collage/fka-sixgun.webp", alt: "Lone rider in the snow" },
  { src: "/images/collage/fka-steppe.webp", alt: "Eagle hunter on the steppe" },
  { src: "/images/collage/fka-gunfight.webp", alt: "Western gunfight" },
  { src: "/images/collage/fka-river.webp", alt: "Jungle river ambush" },
  { src: "/images/collage/fka-buffalo-hunt.webp", alt: "Buffalo hunt" },
  {
    src: "/images/collage/fka-conquistador.webp",
    alt: "Conquistador expedition",
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__collage" aria-hidden="true">
        {collageImages.map((img, i) => (
          <div
            key={i}
            className={`hero__collage-cell hero__collage-cell--${i + 1}`}
          >
            <img src={img.src} alt="" decoding="async" />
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
