import { useForm } from '@tanstack/react-form';
import { APP_CONFIG } from '../config/app';

export default function ContactPage() {
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    onSubmit: ({ value }) => {
      alert(`Message sent!\n\n${JSON.stringify(value, null, 2)}`);
    },
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>Have questions? We're here to help. Reach out to our team.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3>Phone</h3>
              <p>{APP_CONFIG.phone}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h3>Email</h3>
              <p>{APP_CONFIG.email}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Address</h3>
              <p>{APP_CONFIG.address}</p>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <form.Field
              name="name"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'Name is required' : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Full Name</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="Your name"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">{field.state.meta.errors.join(', ')}</span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Email is required';
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                    return 'Invalid email address';
                  return undefined;
                },
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Email</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="your@email.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">{field.state.meta.errors.join(', ')}</span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="subject"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'Subject is required' : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Subject</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="How can we help?"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">{field.state.meta.errors.join(', ')}</span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="message"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'Message is required' : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Message</label>
                  <textarea
                    id={field.name}
                    name={field.name}
                    rows={5}
                    placeholder="Your message..."
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">{field.state.meta.errors.join(', ')}</span>
                  )}
                </div>
              )}
            </form.Field>

            <button type="submit" className="btn btn-primary btn-lg">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
