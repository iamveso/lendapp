import { Link } from '@tanstack/react-router';
import { APP_CONFIG } from '../config/app';

const products = [
  {
    icon: '👤',
    title: 'Personal Loans',
    description:
      'Get the funds you need for any personal expense — from home improvements to unexpected bills. Fast approval with flexible repayment options.',
    features: ['Up to ' + APP_CONFIG.stats.maxLoan, 'Terms: ' + APP_CONFIG.stats.terms + ' months', 'No collateral required'],
  },
  {
    icon: '🚗',
    title: 'Auto Loans',
    description:
      'Finance your dream car with competitive rates. Whether new or used, we make auto financing simple and stress-free.',
    features: ['Competitive rates', 'New & used vehicles', 'Quick pre-approval'],
  },
  {
    icon: '🏠',
    title: 'Mortgage Loans',
    description:
      'Buy your perfect home with our flexible mortgage options. We offer competitive rates for first-time buyers and refinancing.',
    features: ['Fixed & adjustable rates', 'First-time buyer programs', 'Refinancing available'],
  },
  {
    icon: '💼',
    title: 'Business Loans',
    description:
      'Grow your business with capital tailored to your needs. From expansion to equipment purchases, we are here to support your vision.',
    features: ['Up to ' + APP_CONFIG.stats.maxLoan, 'Flexible terms', 'Fast funding'],
  },
];

export default function ProductsPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Our Loan Products</h1>
          <p>Explore our range of loan options designed to meet your financial needs.</p>
        </div>

        <div className="products-grid-full">
          {products.map((product) => (
            <div key={product.title} className="product-card-full">
              <div className="product-icon-large">{product.icon}</div>
              <h2>{product.title}</h2>
              <p className="product-description">{product.description}</p>
              <ul className="product-features">
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link to="/apply" className="btn btn-primary">
                Apply Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
