
import { useRef, type FormEvent } from "react";

function UncontrolledForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = nameRef.current?.value ?? "";
    const email = emailRef.current?.value ?? "";

    alert(`Name: ${name}\nEmail: ${email}`);
  };

  return (
    <section className="form-card">
      <h2>Uncontrolled Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          ref={nameRef}
        />

        <input
          type="email"
          placeholder="Your email"
          ref={emailRef}
        />

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default UncontrolledForm;
