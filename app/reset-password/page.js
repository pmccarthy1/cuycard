"use client";

import { createAuthClient } from "@neon/auth/next";
import { useState } from "react";

const auth = createAuthClient();

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setMessage("This reset link is invalid or expired. Please request a new one.");
      return;
    }
    setBusy(true);
    try {
      await auth.resetPassword({ newPassword: password, token });
      setPassword("");
      setMessage("Password updated. You can now sign in.");
    } catch (error) {
      setMessage(error.message || "Could not reset your password. Please request a new link.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="reset-page">
    <h1>Reset your password</h1>
    <form className="book-auth" onSubmit={submit}>
      <label>New password <input type="password" autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} minLength={8} required /></label>
      <button className="stamp-button" disabled={busy}>Update password</button>
    </form>
    <p role="status">{message}</p>
    <a href="/#stamp-book">Back to Cuycard</a>
  </main>;
}
