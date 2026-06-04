"use client";
import { loginAction } from "../actions/login";

export default function LoginPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await loginAction(formData);
    if (result.success) {
      alert("Login successful!");
    } else {
      alert("Error: " + result.error);
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email: </label>
        <input type="email" id="email" name="email" required />
        <br />
        <br />
        <label htmlFor="password">Password: </label>
        <input type="password" id="password" name="password" required />
        <br />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
