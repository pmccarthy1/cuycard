"use client";

import { createAuthClient } from "@neon/auth/next";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { collections } from "../lib/catalog";

const auth = createAuthClient();

async function bookRequest(method, body) {
  const response = await fetch("/api/book", {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store"
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Could not update your stamp book.");
  return result;
}

export default function StampBook() {
  const [target, setTarget] = useState(null);
  const [user, setUser] = useState(null);
  const [book, setBook] = useState({ discoveries: [], emailNotifications: false });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gameReady, setGameReady] = useState(false);
  const userRef = useRef(null);
  const queue = useRef(Promise.resolve());

  const applyBook = useCallback((result, id) => {
    if (userRef.current?.id !== id) return;
    setBook(result);
    setMessage(result.warning || "");
  }, []);

  const updateBook = useCallback((body) => {
    const id = userRef.current?.id;
    if (!id) return;
    queue.current = queue.current.then(async () => {
      if (userRef.current?.id !== id) return;
      setBusy(true);
      try {
        const result = await bookRequest("POST", body);
        applyBook(result, id);
      } catch (error) {
        if (userRef.current?.id === id) setMessage(error.message);
      } finally {
        if (userRef.current?.id === id) setBusy(false);
      }
    });
  }, [applyBook]);

  const loadSession = useCallback(async () => {
    const { data, error } = await auth.getSession();
    if (error) throw new Error(error.message);
    const currentUser = data?.user ?? null;
    userRef.current = currentUser;
    setUser(currentUser);
    if (!currentUser) return;
    const result = await bookRequest("GET");
    applyBook(result, currentUser.id);
  }, [applyBook]);

  useEffect(() => {
    setTarget(document.querySelector("#stamp-book-root"));
    const onReady = () => setGameReady(true);
    if (window.getCuycardStamp) onReady();
    window.addEventListener("cuycard:ready", onReady);
    loadSession().catch(error => setMessage(error.message));
    const onDiscovery = event => {
      if (userRef.current) updateBook({ action: "discover", ids: [event.detail.friendId] });
      else setMessage("Sign in to save your discovered friends in your stamp book.");
    };
    window.addEventListener("cuycard:discovered", onDiscovery);
    return () => {
      window.removeEventListener("cuycard:ready", onReady);
      window.removeEventListener("cuycard:discovered", onDiscovery);
    };
  }, [loadSession, updateBook]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "signup") {
        await auth.signUp.email({ email, password, name: email.split("@")[0], callbackURL: window.location.origin });
      } else {
        await auth.signIn.email({ email, password });
      }
      await loadSession();
      if (!userRef.current) setMessage("Check your email to verify your account, then sign in.");
      setPassword("");
    } catch (error) {
      setMessage(error.message || "Could not sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function googleSignIn() {
    setBusy(true);
    setMessage("");
    try {
      await auth.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/#stamp-book` });
    } catch (error) {
      setMessage(error.message || "Could not sign in with Google.");
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      await auth.signOut();
      userRef.current = null;
      setUser(null);
      setBook({ discoveries: [], emailNotifications: false });
      setMessage("Signed out. Your stamp book is saved to your account.");
    } catch (error) {
      setMessage(error.message || "Could not sign out.");
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email) {
      setMessage("Enter your email address first.");
      return;
    }
    setBusy(true);
    try {
      await auth.requestPasswordReset({ email, redirectTo: `${window.location.origin}/reset-password` });
      setMessage("If an account exists for that email, a reset link will be sent.");
    } catch (error) {
      setMessage(error.message || "Could not request a password reset.");
    } finally {
      setBusy(false);
    }
  }

  if (!target) return null;
  return createPortal(
    <section className="stamp-book" id="stamp-book" aria-label="Guinea pig stamp book">
      <div className="stamp-heading">
        <div><span className="section-kicker">✿ YOUR KEEPSAKE</span><h2>My stamp book <span>✳</span></h2>
          <p>Save your discoveries and fill your little collections.</p></div>
        {user && <button type="button" className="stamp-button secondary" onClick={signOut} disabled={busy}>Sign out</button>}
      </div>
      {!user ? (
        <div className="book-auth">
          <p>Sign in to save your friends across devices.</p>
          <form onSubmit={submit}>
            <label>Email <input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required /></label>
            <label>Password <input type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} value={password} onChange={event => setPassword(event.target.value)} required /></label>
            <button type="submit" className="stamp-button" disabled={busy}>{mode === "signup" ? "Create account" : "Sign in"}</button>
          </form>
          <div className="book-actions">
            <button type="button" className="stamp-link" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} disabled={busy}>
              {mode === "signin" ? "Create an account" : "Already have an account? Sign in"}
            </button>
            {mode === "signin" && <button type="button" className="stamp-link" onClick={resetPassword} disabled={busy}>Forgot password?</button>}
            <button type="button" className="stamp-button secondary" onClick={googleSignIn} disabled={busy}>Continue with Google</button>
          </div>
        </div>
      ) : (
        <div className="book-account">
          <p>Signed in as {user.email}</p>
          <button type="button" className="stamp-button secondary" disabled={busy} onClick={() => {
            const ids = window.getCuycardDiscoveries?.() || [];
            if (ids.length) updateBook({ action: "discover", ids });
            else setMessage("Answer a question to discover your first friend.");
          }}>Save friends from this game</button>
          <label className="book-notifications">
            <input type="checkbox" checked={book.emailNotifications} disabled={busy} onChange={event => updateBook({ action: "notifications", enabled: event.target.checked })} />
            Email me about new friends and completed collections
          </label>
          <button type="button" className="stamp-link" disabled={busy} onClick={() => updateBook({ action: "retry-notifications" })}>Retry unsent notifications</button>
        </div>
      )}
      <p className="book-message" role="status" aria-live="polite">{message}</p>
      <div className="book-collections">
        {collections.map(collection => {
          const count = collection.friends.filter(friend => book.discoveries.includes(friend.id)).length;
          return <section className="book-collection" key={collection.id}>
            <div className="book-collection-heading"><div><h3>{collection.name}</h3><p>{collection.description}</p></div><strong>{count} / {collection.friends.length}</strong></div>
            <div className="book-stamps">{collection.friends.map(friend => {
              const found = book.discoveries.includes(friend.id);
              return <div key={friend.id} className={`book-stamp${found ? " found" : ""}`} style={{ "--stamp-color": friend.color }} aria-label={`${friend.name}: ${found ? "collected" : "not yet collected"}`}>
                {found && gameReady
                  ? <div className={`stamp-art card ${friend.id}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: window.getCuycardStamp(friend.id) }} />
                  : <span aria-hidden="true">?</span>}
                <strong>{friend.name}</strong>{found && friend.food && <small>{friend.food}</small>}<small>{found ? "DISCOVERED" : "TO DISCOVER"}</small>
              </div>;
            })}</div>
          </section>;
        })}
      </div>
    </section>,
    target
  );
}
