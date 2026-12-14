import { useState } from "react";
import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";
import { Field, Form, Formik, type FieldProps } from "formik";
import * as Yup from "yup";

type RegistrationValues = {
  name: string;
  email: string;
  password: string;
  phone: string;
};

type RegistrationFieldProps = {
  name: keyof RegistrationValues;
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
};

const initialValues: RegistrationValues = { name: "", email: "", password: "", phone: "" };

const registrationSchema = Yup.object({
  name: Yup.string().trim().min(2, "Enter at least 2 characters.").max(60, "Name must be 60 characters or fewer.").required("Name is required."),
  email: Yup.string().trim().email("Enter a valid email address.").required("Email is required."),
  password: Yup.string().min(8, "Use at least 8 characters.").matches(/[A-Z]/, "Add at least one uppercase letter.").matches(/[0-9]/, "Add at least one number.").required("Password is required."),
  phone: Yup.string().trim().matches(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone number.").required("Phone number is required."),
});

function RegistrationField({ name, label, type, autoComplete, placeholder }: RegistrationFieldProps) {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps<string>) => (
        <TextField
          {...field}
          id={name}
          label={label}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          error={Boolean(meta.touched && meta.error)}
          helperText={meta.touched && meta.error ? meta.error : " "}
          fullWidth
        />
      )}
    </Field>
  );
}

export default function RegistrationForm() {
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

  return (
    <Paper component="section" variant="outlined" className="registration-panel" aria-labelledby="registration-title">
      <Box sx={{ display: "grid", gap: 2.5 }}>
        <Box>
          <Typography className="eyebrow" component="p">JOIN THE SPACE</Typography>
          <Typography id="registration-title" variant="h2" component="h2">Create your profile</Typography>
        </Box>

        {submitted && (
          <Alert severity="success" role="status">
            Profile created for <strong>{submitted.name}</strong> ({submitted.email}).
          </Alert>
        )}

        <Formik
          initialValues={initialValues}
          validationSchema={registrationSchema}
          onSubmit={(values, helpers) => {
            setSubmitted({ name: values.name.trim(), email: values.email.trim() });
            helpers.resetForm();
          }}
        >
          {({ isSubmitting }) => (
            <Form noValidate>
              <Box className="registration-form">
                <RegistrationField name="name" label="Full name" type="text" autoComplete="name" placeholder="Alex Morgan" />
                <RegistrationField name="email" label="Email address" type="email" autoComplete="email" placeholder="alex@example.com" />
                <RegistrationField name="password" label="Password" type="password" autoComplete="new-password" placeholder="At least 8 characters" />
                <RegistrationField name="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+1 (555) 123-4567" />
        <Box sx={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 1.5 }}>
                  <Button className="submit-button" type="submit" variant="contained" disabled={isSubmitting}>
                    Create profile
                  </Button>
                  <Typography variant="caption" color="text.secondary">
                    Password must contain at least 8 characters, one uppercase letter, and one number.
                  </Typography>
        </Box>
              </Box>
            </Form>
          )}
        </Formik>
      </Box>
    </Paper>
  );
}
