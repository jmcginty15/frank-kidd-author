import { Link } from "react-router-dom";
import { JmWebDevLogo } from "./JmWebDevLogo";
import "./Footer.css";

const JM_WEB_DEV_URL = "https://jmwebdevelopment.net/";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Link to="/" className="footer__brand">
          <img
            src="/images/pulp-west-logo.webp"
            alt="Pulp West"
            className="footer__logo"
          />
          <div>
            <p className="footer__name">Frank Kidd</p>
            <p className="footer__tagline">Adventure in the Pulp Tradition</p>
          </div>
        </Link>

        <nav className="footer__links">
          <Link to="/#books">Books</Link>
          <Link to="/#about">About</Link>
          <a
            href="https://blog.pulpwest.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pulp West
          </a>
          <a
            href="https://substack.com/@frankkidd"
            target="_blank"
            rel="noopener noreferrer"
          >
            Substack
          </a>
        </nav>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Frank Kidd. All rights reserved.
          </p>

          <div className="footer__credit">
            <a
              href={JM_WEB_DEV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__credit-link"
              aria-label="JM Web Development LLC"
            >
              <JmWebDevLogo className="footer__credit-logo" />
            </a>
            <span className="footer__credit-text">
              Web design by{" "}
              <a
                href={JM_WEB_DEV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__credit-name"
              >
                JM Web Development LLC
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
