import { useState } from "react";
import {
  apiErrorMessage,
  API_URL,
  AUTH_CONNECTION_ERROR,
  readApiResponse,
} from "../services/api.js";
import {
  AuthBrandIntro,
  AuthLayout,
  AuthSubmitButton,
  SocialAuth,
  useSocialAuthSuccess,
} from "./AuthLayout.jsx";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  useSocialAuthSuccess();

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const cleanIdentifier = identifier.trim();
    setFeedback("");

    if (!cleanIdentifier || !password) {
      setFeedback("Enter your username or email and password.");
      form.elements[!cleanIdentifier ? "identifier" : "current-password"].focus();
      return;
    }

    const loginUrl = `${API_URL}/api/login`;
    setBusy(true);
    try {
      const response = await fetch(loginUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: cleanIdentifier, password }),
      });
      const data = await readApiResponse(response);
      if (!response.ok) {
        setFeedback(
          apiErrorMessage(
            data,
            `Sign-in failed (${response.status}). Please try again.`,
          ),
        );
        return;
      }

      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("username", data.username);
      window.location.href = "/dashboard";
    } catch (error) {
      console.error(`Sign-in request failed: ${loginUrl}`, error);
      setFeedback(AUTH_CONNECTION_ERROR);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout login intro={<AuthBrandIntro login />}>
      <section
        className="register-form-panel login-form-panel"
        aria-labelledby="login-title"
      >
        <div className="register-form-heading">
          <p className="register-step">
            WELCOME BACK <span>NEXUSAPP</span>
          </p>
          <h2 id="login-title">Sign in to your account</h2>
          <p>Enter your username or email and password to continue.</p>
        </div>
        <form id="login-form" noValidate onSubmit={handleSubmit}>
          <label className="register-label" htmlFor="login-identifier">
            Username or Email
          </label>
          <div className="input-group register-input-group">
            <i className="fa-solid fa-user" aria-hidden="true"></i>
            <input
              type="text"
              id="login-identifier"
              name="identifier"
              placeholder="Username or email address"
              autoComplete="username"
              required
              aria-describedby="login-identifier-hint"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
            />
          </div>
          <p className="field-hint" id="login-identifier-hint">
            Use the username or email address linked to your account.
          </p>

          <label className="register-label" htmlFor="login-password">
            Password
          </label>
          <div className="input-group register-input-group password-field">
            <i className="fa-solid fa-lock" aria-hidden="true"></i>
            <input
              type={showPassword ? "text" : "password"}
              id="login-password"
              name="current-password"
              placeholder="Your password"
              autoComplete="current-password"
              required
              aria-describedby="login-password-hint"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              className="password-toggle"
              type="button"
              data-password-toggle="login-password"
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((shown) => !shown)}
            >
              <i
                className={`fa-regular fa-eye${showPassword ? "-slash" : ""}`}
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <p className="field-hint" id="login-password-hint">
            Your password is private and never shown to other members.
          </p>

          <p
            className={`form-feedback${feedback ? " is-error" : ""}`}
            id="login-feedback"
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
          <AuthSubmitButton busy={busy} loadingLabel="Signing in...">
            Sign in
          </AuthSubmitButton>
        </form>
        <div className="social-auth-divider">
          <span>or continue with</span>
        </div>
        <SocialAuth onError={setFeedback} />
        <p className="switch-text register-switch">
          New to NexusApp? <a href="/register">Create an account</a>
        </p>
      </section>
    </AuthLayout>
  );
}
