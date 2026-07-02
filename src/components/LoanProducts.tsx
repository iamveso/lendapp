import { Link } from '@tanstack/react-router';

const products = [
  { icon: '👤', title: 'Personal Loans', description: 'For any personal need' },
  { icon: '🚗', title: 'Auto Loans', description: 'Finance your dream car' },
  { icon: '🏠', title: 'Mortgage Loans', description: 'Buy your perfect home' },
  { icon: '💼', title: 'Business Loans', description: 'Grow your business' },
];

export default function LoanProducts() {
  return (
    <section className="loan-products">
      <div className="container">
        <div className="section-header">
          <h2>Our Loan Products</h2>
          <p>Choose from our wide range of loan options</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.title} className="product-card">
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
            </div>
          ))}
        </div>

        <div className="products-cta">
          <Link to="/products" className="btn btn-primary">
            View All Loan Types
          </Link>
        </div>
      </div>
    </section>
  );
}
