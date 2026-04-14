import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Frank Kidd</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="bookpage__not-found">
        <h1>Page Not Found</h1>
        <p style={{ color: "var(--color-text-muted)" }}>
          The page you're looking for doesn't exist.
        </p>
        <Link to="/">Go back home</Link>
      </div>
    </>
  );
}
