import { Link } from '@tanstack/react-router';
import { APP_CONFIG } from '../config/app';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span>{APP_CONFIG.name}</span>
            </Link>
            <p className="footer-tagline">{APP_CONFIG.tagline}</p>
            <div className="footer-social">
              <a href={APP_CONFIG.social.twitter} aria-label="Twitter" className="social-link">
                𝕏
              </a>
              <a href={APP_CONFIG.social.facebook} aria-label="Facebook" className="social-link">
                f
              </a>
              <a href={APP_CONFIG.social.linkedin} aria-label="LinkedIn" className="social-link">
                in
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/status">Check Application Status</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Loan Products</h4>
            <ul>
              <li><Link to="/products">Personal Loans</Link></li>
              <li><Link to="/products">Auto Loans</Link></li>
              <li><Link to="/products">Mortgage Loans</Link></li>
              <li><Link to="/products">Business Loans</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <span className="footer-contact-icon">📞</span>
                {APP_CONFIG.phone}
              </li>
              <li>
                <span className="footer-contact-icon">✉️</span>
                {APP_CONFIG.email}
              </li>
              <li>
                <span className="footer-contact-icon">📍</span>
                {APP_CONFIG.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} {APP_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
