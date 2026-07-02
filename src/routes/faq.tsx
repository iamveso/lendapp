import { APP_CONFIG } from '../config/app';

const faqs = [
  {
    q: 'What is the maximum loan amount I can apply for?',
    a: `You can apply for loans up to ${APP_CONFIG.stats.maxLoan}. The exact amount you qualify for depends on your current financial situation and ability to repay.`,
  },
  {
    q: 'Do you perform credit checks?',
    a: 'No! We do not perform traditional credit checks. We focus on your current financial situation rather than your credit history, making our loans accessible to more people.',
  },
  {
    q: 'How long does the approval process take?',
    a: `Our pre-approval process is lightning fast — typically just minutes. Once pre-approved, final approval and funding can happen within 24-48 hours.`,
  },
  {
    q: 'What loan terms are available?',
    a: `We offer flexible terms ranging from ${APP_CONFIG.stats.terms} months, allowing you to choose a repayment schedule that fits your budget.`,
  },
  {
    q: 'What types of loans do you offer?',
    a: 'We offer Personal Loans, Auto Loans, Mortgage Loans, and Business Loans. Each is tailored to meet specific financial needs.',
  },
  {
    q: 'Is my personal information secure?',
    a: 'Absolutely. We use bank-level security encryption to protect all your personal and financial information. Your privacy is our top priority.',
  },
  {
    q: 'What documents do I need to apply?',
    a: 'The basic application requires your personal identification, proof of income, and bank account details. Specific loan types may require additional documents.',
  },
  {
    q: 'Can I pay off my loan early?',
    a: 'Yes! We encourage early repayment and do not charge any prepayment penalties. Paying off your loan early can save you on interest.',
  },
];

export default function FaqPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our loan services.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={index} className="faq-item">
              <summary className="faq-question">{faq.q}</summary>
              <p className="faq-answer">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
