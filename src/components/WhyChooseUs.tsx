const reasons = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description:
      'Get pre-approved in minutes, not days. Our streamlined process ensures quick decisions so you can access funds when you need them most.',
  },
  {
    icon: '🛡️',
    title: 'No Credit Check',
    description:
      'Your credit score won\'t hold you back. We focus on your current financial situation rather than your past, making loans accessible to everyone.',
  },
  {
    icon: '🔒',
    title: '100% Secure',
    description:
      'Your personal information is protected with bank-level security encryption. We take your privacy and data security seriously.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-us">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose Us</h2>
          <p>Fast, reliable, and secure loan solutions</p>
        </div>

        <div className="why-us-grid">
          {reasons.map((reason) => (
            <div key={reason.title} className="why-card">
              <div className="why-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
