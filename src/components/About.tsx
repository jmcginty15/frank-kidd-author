import { ExternalLink } from "lucide-react";
import bioPhoto from "../assets/frank-kidd-bio.webp";
import "./About.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__container">
        <div className="about__portrait-col">
          <div className="about__portrait-wrap">
            <img
              src={bioPhoto}
              alt="Frank Kidd"
              className="about__portrait"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about__text">
          <p className="section-label">About the Author</p>
          <h2 className="section-title">Frank Kidd</h2>

          <div className="about__bio">
            <p>
              Frank Kidd is an author and screenwriter living in Missouri. He
              writes across genres, but specializes in westerns and historical
              adventure. He is also a veteran, an outdoorsman, and an amateur
              historian.
            </p>
            <p>
              Some of his favorite authors include Louis L'Amour, Jack London,
              Richard Matheson, and Robert E. Howard.
            </p>
            <p>
              You can follow his work via his online publication,{" "}
              <a
                href="https://blog.pulpwest.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pulp West
              </a>
              .
            </p>
          </div>

          <div className="about__links">
            <a
              href="https://substack.com/@frankkidd"
              className="about__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} />
              Substack Profile
            </a>
            <a
              href="https://blog.pulpwest.com/"
              className="about__link about__link--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/pulp-west-logo.webp"
                alt=""
                className="about__link-icon"
              />
              Read Pulp West
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
