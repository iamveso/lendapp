import { useForm } from '@tanstack/react-form';
import { APP_CONFIG } from '../config/app';
import { Link } from '@tanstack/react-router';

export default function StatusPage() {
  const form = useForm({
    defaultValues: {
      applicationId: '',
      email: '',
    },
    onSubmit: ({ value }) => {
      alert(`Checking status for Application #${value.applicationId}`);
    },
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Check Application Status</h1>
          <p>Enter your application ID and email to check the status of your loan application.</p>
        </div>

        <div className="status-form-wrapper">
          <form
            className="status-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <form.Field
              name="applicationId"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'Application ID is required' : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Application ID</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="e.g. APP-2025-001234"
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
                  <label htmlFor={field.name}>Email Address</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="john@example.com"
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

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg">
                Check Status
              </button>
              <Link to="/apply" className="btn btn-outline btn-lg">
                New Application
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
