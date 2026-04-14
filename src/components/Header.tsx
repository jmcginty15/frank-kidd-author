import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`header${scrolled || !isHome ? " header--scrolled" : ""}`}
    >
      <div className="header__inner">
        <Link to="/" className="header__brand" onClick={close}>
          <img
            src="/images/pulp-west-logo.webp"
            alt="Pulp West"
            className="header__logo"
          />
          <span className="header__name">Frank Kidd</span>
        </Link>

        <nav className={`header__nav${menuOpen ? " header__nav--open" : ""}`}>
          {isHome ? (
            <a href="#books" className="header__link" onClick={close}>
              Books
            </a>
          ) : (
            <Link to="/#books" className="header__link" onClick={close}>
              Books
            </Link>
          )}
          {isHome ? (
            <a href="#about" className="header__link" onClick={close}>
              About
            </a>
          ) : (
            <Link to="/#about" className="header__link" onClick={close}>
              About
            </Link>
          )}
          <a
            href="https://blog.pulpwest.com/"
            className="header__link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Pulp West
          </a>
          <a
            href="https://blog.pulpwest.com/subscribe"
            className="header__cta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Subscribe
          </a>
        </nav>

        <button
          className="header__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
