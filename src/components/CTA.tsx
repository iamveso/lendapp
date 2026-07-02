import { Link } from '@tanstack/react-router';
import { APP_CONFIG } from '../config/app';

export default function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>
            Join thousands of satisfied customers who got their loans approved with us.
          </p>
          <div className="cta-actions">
            <Link to="/apply" className="btn btn-primary btn-lg">
              Apply for Loan
            </Link>
            <Link to="/status" className="btn btn-white btn-lg">
              Check Status
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
