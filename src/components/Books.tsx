import { Link } from "react-router-dom";
import {
  ArrowRight,
  Headphones,
  ShoppingCart,
  ExternalLink,
} from "lucide-react";
import { books } from "../data/books";
import type { BookLink } from "../data/books";
import "./Books.css";

function LinkIcon({ type }: { type: BookLink["icon"] }) {
  switch (type) {
    case "headphones":
      return <Headphones size={16} />;
    case "cart":
      return <ShoppingCart size={16} />;
    default:
      return <ExternalLink size={16} />;
  }
}

export default function Books() {
  return (
    <section className="books" id="books">
      <div className="books__container">
        <div className="books__header">
          <p className="section-label">The Novels</p>
          <h2 className="section-title">Books by Frank Kidd</h2>
        </div>

        <div className="books__list">
          {books.map((book, i) => (
            <article
              key={book.id}
              className={`book${i % 2 === 1 ? " book--reverse" : ""}`}
            >
              <Link to={`/book/${book.slug}`} className="book__cover-wrap">
                <div className="book__cover-glow" />
                <img
                  src={book.cover}
                  alt={`${book.title} book cover`}
                  className="book__cover"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="book__info">
                <span className="book__genre">{book.genre}</span>
                <Link to={`/book/${book.slug}`} className="book__title-link">
                  <h3 className="book__title">{book.title}</h3>
                </Link>
                <p className="book__tagline">{book.tagline}</p>

                <div className="book__links">
                  {book.links
                    .filter((link) => link.icon !== "amazon")
                    .map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        className="book__link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkIcon type={link.icon} />
                        {link.label}
                      </a>
                    ))}
                  {book.audiobookComingSoon && (
                    <span className="book__coming-soon">
                      <Headphones size={16} />
                      Audiobook Coming Soon
                    </span>
                  )}
                </div>

                <Link to={`/book/${book.slug}`} className="book__read-more">
                  Read More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
