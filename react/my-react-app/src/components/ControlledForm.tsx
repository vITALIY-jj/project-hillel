
import { useState, type FormEvent } from "react";

function ControlledForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert(`Name: ${name}\nEmail: ${email}`);
  };

  return (
    <section className="form-card">
      <h2>Controlled Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </section>
  );
}

export default ControlledForm;
