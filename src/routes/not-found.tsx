import { Link } from '@tanstack/react-router';

export default function NotFoundPage() {
  return (
    <section className="page-section not-found-page">
      <div className="container">
        <div className="not-found-content">
          <span className="not-found-code">404</span>
          <h1>Page Not Found</h1>
          <p>The page you are looking for does not exist or has been moved.</p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              Go Home
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
