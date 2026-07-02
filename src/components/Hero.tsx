import { Link } from '@tanstack/react-router';
import { APP_CONFIG } from '../config/app';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-badge">✨ No Credit Check Required</span>
          <h1 className="hero-title">
            Get Your Loan Approved Today!
          </h1>
          <p className="hero-text">
            {APP_CONFIG.name} offers unsecured loans with no credit check required.
            Fast pre-approval process with competitive rates.
          </p>

          <div className="hero-features">
            <div className="hero-feature">
              <span className="hero-feature-icon">✅</span>
              <span>No Credit Check</span>
            </div>
            <div className="hero-feature">
              <span className="hero-feature-icon">⚡</span>
              <span>Fast Approval</span>
            </div>
            <div className="hero-feature">
              <span className="hero-feature-icon">🔒</span>
              <span>Secure Process</span>
            </div>
          </div>

          <div className="hero-actions">
            <Link to="/apply" className="btn btn-primary btn-lg hero-cta">
              Apply Now
            </Link>
            <Link to="/status" className="btn btn-outline btn-lg">
              Check Status
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">💳</div>
            <div className="hero-card-stat">{APP_CONFIG.stats.maxLoan}</div>
            <div className="hero-card-label">Max Loan Amount</div>
          </div>
        </div>
      </div>
    </section>
  );
}
