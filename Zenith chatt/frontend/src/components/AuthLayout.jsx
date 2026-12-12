import { useEffect, useState } from "react";
import NexusAntigravityTitle from "./NexusAntigravityTitle.jsx";
import { API_URL } from "../services/api.js";

export function AuthLayout({ login = false, intro, children }) {
  return (
    <main className={`register-layout${login ? " login-layout" : ""}`}>
      <section
        className={`register-intro${login ? " login-intro" : ""}`}
        aria-labelledby={login ? "login-welcome" : "register-welcome"}
      >
        <a
          className="register-brand"
          href="/login"
          aria-label={login ? "NexusApp sign in" : "NexusApp home"}
        >
          <span className="logo-badge">
            <i className="fa-solid fa-bolt" aria-hidden="true">
              <b>N</b>
            </i>
          </span>
          <span>NexusApp</span>
        </a>
        {intro}
      </section>
      {children}
    </main>
  );
}

export function AuthSubmitButton({ children, busy, loadingLabel }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const gathered = hovered || focused;

  return (
    <div
      className="nexus-submit-wrap"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) =>
        setFocused(event.currentTarget.contains(event.relatedTarget))
      }
    >
      <div className="nexus-submit-backdrop" aria-hidden="true">
        <NexusAntigravityTitle gathered={gathered} />
      </div>
      <button
        type="submit"
        className="btn-primary register-submit"
        disabled={busy}
      >
        <span>{busy ? loadingLabel : children}</span>
        <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
    </div>
  );
}

export function AuthBrandIntro({ login = false }) {
  return (
    <>
      <div className="register-intro-copy">
        {login ? (
          <>
            <p className="register-eyebrow">YOUR SPACE IS READY</p>
            <h1 id="login-welcome">Good to see you again.</h1>
            <p>
              Sign in to catch up with your rooms and pick up right where the
              conversation left off.
            </p>
          </>
        ) : (
          <>
            <p className="register-eyebrow">A better place to talk</p>
            <h1 id="register-welcome">
              Your people.<br />One conversation away.
            </h1>
            <p>
              Create your account to join a room, meet your team, and keep the
              conversation moving.
            </p>
          </>
        )}
      </div>
      <div className="register-note">
        {login ? (
          <i className="fa-solid fa-comments" aria-hidden="true"></i>
        ) : (
          <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
        )}
        <span>
          {login
            ? "Your conversations are waiting."
            : "Your password is stored securely."}
        </span>
      </div>
    </>
  );
}

export function SocialAuth({ onError, signup = false }) {
  const [loadingProvider, setLoadingProvider] = useState("");

  async function signIn(provider) {
    const popup = window.open(
      "about:blank",
      "zenith-social-auth",
      "width=520,height=680,noopener=no",
    );
    if (!popup) {
      onError("Allow pop-ups to continue with social sign-in.");
      return;
    }

    popup.document.open();
    popup.document.write(
      "<!doctype html><title>NexusApp</title><p>Preparing secure sign-in…</p>",
    );
    popup.document.close();
    setLoadingProvider(provider);

    try {
      const response = await fetch(`${API_URL}/api/auth/providers`);
      const data = await response.json();
      if (!response.ok || !data.providers?.includes(provider)) {
        const message = `${provider} sign-in is not configured yet. The app administrator must add its OAuth client credentials to the backend.`;
        popup.close();
        onError(message);
        return;
      }
      popup.location.href = `${API_URL}/auth/${provider}/login`;
    } catch (error) {
      console.error("Social sign-in request failed.", error);
      popup.close();
      onError("We couldn't connect to the server. Please try again in a moment.");
    } finally {
      setLoadingProvider("");
    }
  }

  return (
    <div
      className="social-auth-options"
      aria-label={signup ? "Social sign-up options" : "Social sign-in options"}
    >
      {[
        ["google", "Google", "4285F4"],
        ["github", "GitHub", "181717"],
        ["x", "X", "000000"],
      ].map(([provider, label, color]) => (
        <button
          className="social-auth-button"
          type="button"
          data-auth-provider={provider}
          key={provider}
          disabled={Boolean(loadingProvider)}
          onClick={() => signIn(provider)}
        >
          <img src={`https://cdn.simpleicons.org/${provider}/${color}`} alt="" />
          <span>{loadingProvider === provider ? "Connecting…" : label}</span>
        </button>
      ))}
    </div>
  );
}

export function useSocialAuthSuccess() {
  useEffect(() => {
    const expectedOrigin = new URL(API_URL, window.location.origin).origin;
    const onMessage = (event) => {
      if (
        event.origin !== expectedOrigin ||
        event.data?.type !== "zenith-auth-success" ||
        !event.data.user?.user_id ||
        !event.data.user?.username
      ) {
        return;
      }
      localStorage.setItem("user_id", event.data.user.user_id);
      localStorage.setItem("username", event.data.user.username);
      window.location.href = "/dashboard";
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
}
