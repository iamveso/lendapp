import { APP_CONFIG } from '../config/app';

const stats = [
  { value: APP_CONFIG.stats.maxLoan, label: 'Max Loan Amount', icon: '💰' },
  { value: APP_CONFIG.stats.terms, label: 'Months Terms', icon: '📅' },
  { value: APP_CONFIG.stats.approvalRate, label: 'Approval Rate', icon: '📈' },
  { value: APP_CONFIG.stats.support, label: 'Support', icon: '🎧' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
