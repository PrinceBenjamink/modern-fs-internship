"use client";

import { signupAction } from "@/app/actions/signup";

export default function SignupPage() {
  async function handleSubmit(e: any) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await signupAction(formData);
    if (result.success) {
      alert("Signup successful!");
      form.reset();
    } else {
      alert("Error: " + result.error);
    }
  }

  return (
    <div>
      <h1>Signup Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input type="text" id="name" name="name" required />
        <br />
        <br />
        <label htmlFor="email">Email: </label>
        <input type="email" id="email" name="email" required />
        <br />
        <br />
        <label htmlFor="password">Password: </label>
        <input type="password" id="password" name="password" required />
        <br />
        <br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
