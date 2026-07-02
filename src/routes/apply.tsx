import { useForm } from "@tanstack/react-form";
import { APP_CONFIG } from "../config/app";
import { Link } from "@tanstack/react-router";

interface LoanFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  loanType: string;
  loanAmount: string;
  loanTerm: string;
  employmentStatus: string;
  monthlyIncome: string;
}

export default function ApplyPage() {
  const form = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      loanType: "personal",
      loanAmount: "",
      loanTerm: "",
      employmentStatus: "",
      monthlyIncome: "",
    } as LoanFormValues,
    onSubmit: ({ value }) => {
      alert(`Application submitted!\n\n${JSON.stringify(value, null, 2)}`);
      // In a real app, this would send data to an API
    },
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Apply for a Loan</h1>
          <p>
            Fill out the form below and get pre-approved in minutes. No credit
            check required.
          </p>
        </div>

        <form
          className="loan-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <div className="form-grid">
            <form.Field
              name="firstName"
              validators={{
                onChange: ({ value }) =>
                  !value ? "First name is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>First Name</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="John"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="lastName"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Last name is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Last Name</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="Doe"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return "Email is required";
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                    return "Invalid email address";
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
                    placeholder="john@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="phone"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Phone number is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Phone</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field name="loanType">
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Loan Type</label>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  >
                    <option value="personal">Personal Loan</option>
                    <option value="auto">Auto Loan</option>
                    <option value="mortgage">Mortgage Loan</option>
                    <option value="business">Business Loan</option>
                  </select>
                </div>
              )}
            </form.Field>

            <form.Field
              name="loanAmount"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Loan amount is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Loan Amount ($)</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    placeholder="10000"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="loanTerm"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Loan term is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Loan Term (months)</label>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  >
                    <option value="">Select term...</option>
                    <option value="24">24 months</option>
                    <option value="36">36 months</option>
                    <option value="48">48 months</option>
                    <option value="60">60 months</option>
                    <option value="72">72 months</option>
                    <option value="84">84 months</option>
                    <option value="108">108 months</option>
                  </select>
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="employmentStatus"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Employment status is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Employment Status</label>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  >
                    <option value="">Select status...</option>
                    <option value="employed">Employed</option>
                    <option value="self-employed">Self-Employed</option>
                    <option value="unemployed">Unemployed</option>
                    <option value="retired">Retired</option>
                  </select>
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="monthlyIncome"
              validators={{
                onChange: ({ value }) =>
                  !value ? "Monthly income is required" : undefined,
              }}
            >
              {(field) => (
                <div className="form-group">
                  <label htmlFor={field.name}>Monthly Income ($)</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    placeholder="5000"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="form-error">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Submit Application
            </button>
            <Link to="/status" className="btn btn-outline btn-lg">
              Check Application Status
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
