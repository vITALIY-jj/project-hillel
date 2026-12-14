import { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

type RegistrationValues = {
  name: string;
  email: string;
  password: string;
  phone: string;
};

const initialValues: RegistrationValues = {
  name: "",
  email: "",
  password: "",
  phone: "",
};

const registrationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Enter at least 2 characters.")
    .max(60, "Name must be 60 characters or fewer.")
    .required("Name is required."),
  email: Yup.string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  password: Yup.string()
    .min(8, "Use at least 8 characters.")
    .matches(/[A-Z]/, "Add at least one uppercase letter.")
    .matches(/[0-9]/, "Add at least one number.")
    .required("Password is required."),
  phone: Yup.string()
    .trim()
    .matches(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone number.")
    .required("Phone number is required."),
});

export default function RegistrationForm() {
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

  return (
    <section className="registration-panel" aria-labelledby="registration-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">JOIN THE SPACE</p>
          <h2 id="registration-title">Create your profile</h2>
        </div>
      </div>

      {submitted && (
        <p className="form-success" role="status">
          Profile created for <strong>{submitted.name}</strong> ({submitted.email}).
        </p>
      )}

      <Formik
        initialValues={initialValues}
        validationSchema={registrationSchema}
        onSubmit={(values, helpers) => {
          setSubmitted({ name: values.name.trim(), email: values.email.trim() });
          helpers.resetForm();
        }}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="registration-form" noValidate>
            <label className="form-field" htmlFor="name">
              <span>Full name</span>
              <Field
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Alex Morgan"
                aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? "name-error" : undefined}
              />
              <ErrorMessage name="name" component="span" className="field-error" id="name-error" />
            </label>

            <label className="form-field" htmlFor="email">
              <span>Email address</span>
              <Field
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@example.com"
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? "email-error" : undefined}
              />
              <ErrorMessage name="email" component="span" className="field-error" id="email-error" />
            </label>

            <label className="form-field" htmlFor="password">
              <span>Password</span>
              <Field
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                aria-invalid={Boolean(touched.password && errors.password)}
                aria-describedby={touched.password && errors.password ? "password-error" : undefined}
              />
              <ErrorMessage name="password" component="span" className="field-error" id="password-error" />
            </label>

            <label className="form-field" htmlFor="phone">
              <span>Phone number</span>
              <Field
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 (555) 123-4567"
                aria-invalid={Boolean(touched.phone && errors.phone)}
                aria-describedby={touched.phone && errors.phone ? "phone-error" : undefined}
              />
              <ErrorMessage name="phone" component="span" className="field-error" id="phone-error" />
            </label>

            <button className="submit-button" type="submit" disabled={isSubmitting}>
              Create profile
            </button>
            <p className="form-hint">Password must contain at least 8 characters, one uppercase letter, and one number.</p>
          </Form>
        )}
      </Formik>
    </section>
  );
}
