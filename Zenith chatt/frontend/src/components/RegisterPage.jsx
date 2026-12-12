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

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  useSocialAuthSuccess();

  const hasMinimumLength = password.length >= 8;
  const hasLettersAndNumbers =
    /[A-Za-z]/.test(password) && /\d/.test(password);
  const passwordStrength =
    Number(hasMinimumLength) +
    Number(hasLettersAndNumbers) +
    Number(password.length >= 12);
  const passwordMatches = password === confirmPassword;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();
    setFeedback("");

    if (cleanUsername.length < 3 || cleanUsername.length > 24) {
      setFeedback("Username must be between 3 and 24 characters.");
      form.elements.username.focus();
      return;
    }
    if (!form.elements.email.validity.valid) {
      setFeedback("Enter a valid email address.");
      form.elements.email.focus();
      return;
    }
    if (!hasMinimumLength || !hasLettersAndNumbers) {
      setFeedback(
        "Use at least 8 characters, including a letter and a number.",
      );
      form.elements["new-password"].focus();
      return;
    }
    if (new TextEncoder().encode(password).length > 72) {
      setFeedback("Password must be 72 bytes or fewer.");
      form.elements["new-password"].focus();
      return;
    }
    if (password !== confirmPassword) {
      setFeedback("Those passwords do not match yet.");
      form.elements["confirm-password"].focus();
      return;
    }

    const signupUrl = `${API_URL}/api/signup`;
    setBusy(true);
    try {
      const response = await fetch(signupUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cleanUsername,
          email: cleanEmail,
          password,
          confirm_password: confirmPassword,
        }),
      });
      const data = await readApiResponse(response);
      if (!response.ok) {
        setFeedback(
          apiErrorMessage(
            data,
            `Registration failed (${response.status}). Please try again.`,
          ),
        );
        return;
      }

      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("username", data.username);
      window.location.href = "/dashboard";
    } catch (error) {
      console.error(`Registration request failed: ${signupUrl}`, error);
      setFeedback(AUTH_CONNECTION_ERROR);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout intro={<AuthBrandIntro />}>
      <section className="register-form-panel" aria-labelledby="register-title">
        <div className="register-form-heading">
          <p className="register-step">
            LET GET YOU STARTED <span>WITH NEXUSAPP</span>
          </p>
          <h2 id="register-title">Create your account</h2>
          <p>Set up your profile and choose a password to get started.</p>
        </div>
        <form id="signup-form" noValidate onSubmit={handleSubmit}>
          <label className="register-label" htmlFor="signup-username">
            Username
          </label>
          <div className="input-group register-input-group">
            <i className="fa-solid fa-user" aria-hidden="true"></i>
            <input
              type="text"
              id="signup-username"
              name="username"
              placeholder="e.g. alexrivera"
              autoComplete="username"
              minLength="3"
              maxLength="24"
              required
              aria-describedby="username-hint"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          <p className="field-hint" id="username-hint">
            3–24 characters. This is how others will know you.
          </p>

          <label className="register-label" htmlFor="signup-email">
            Email
          </label>
          <div className="input-group register-input-group">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <input
              type="email"
              id="signup-email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              aria-describedby="email-hint"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <p className="field-hint" id="email-hint">
            Use an email address you can access.
          </p>

          <label className="register-label" htmlFor="signup-password">
            Password
          </label>
          <div className="input-group register-input-group password-field">
            <i className="fa-solid fa-lock" aria-hidden="true"></i>
            <input
              type={showPassword ? "text" : "password"}
              id="signup-password"
              name="new-password"
              placeholder="Create a password"
              autoComplete="new-password"
              required
              aria-describedby="password-rules"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              className="password-toggle"
              type="button"
              data-password-toggle="signup-password"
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
          <div className="password-meter" aria-label="Password strength">
            <span
              id="password-meter-fill"
              data-strength={password ? String(passwordStrength) : "0"}
            ></span>
          </div>
          <ul className="password-rules" id="password-rules">
            <li className={hasMinimumLength ? "passed" : ""} data-rule="length">
              <i className="fa-solid fa-circle-check" aria-hidden="true"></i> At
              least 8 characters
            </li>
            <li
              className={hasLettersAndNumbers ? "passed" : ""}
              data-rule="variety"
            >
              <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Mix
              letters and numbers
            </li>
          </ul>

          <label
            className="register-label"
            htmlFor="signup-confirm-password"
          >
            Confirm password
          </label>
          <div className="input-group register-input-group password-field">
            <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="signup-confirm-password"
              name="confirm-password"
              placeholder="Enter your password again"
              autoComplete="new-password"
              required
              aria-describedby="password-match"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
            <button
              className="password-toggle"
              type="button"
              data-password-toggle="signup-confirm-password"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              title={showConfirmPassword ? "Hide password" : "Show password"}
              onClick={() =>
                setShowConfirmPassword((shown) => !shown)
              }
            >
              <i
                className={`fa-regular fa-eye${showConfirmPassword ? "-slash" : ""}`}
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <p
            className={`field-hint password-match${confirmPassword ? (passwordMatches ? " is-valid" : " is-invalid") : ""}`}
            id="password-match"
            aria-live="polite"
          >
            {!confirmPassword
              ? "Re-enter your password to confirm it."
              : passwordMatches
                ? "Passwords match."
                : "Passwords do not match."}
          </p>

          <p
            className={`form-feedback${feedback ? " is-error" : ""}`}
            id="signup-feedback"
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
          <AuthSubmitButton busy={busy} loadingLabel="Creating account...">
            Create account
          </AuthSubmitButton>
        </form>
        <div className="social-auth-divider">
          <span>or continue with</span>
        </div>
        <SocialAuth onError={setFeedback} signup />
        <p className="switch-text register-switch">
          Already part of NexusApp? <a href="/login">Sign in</a>
        </p>
      </section>
    </AuthLayout>
  );
}
