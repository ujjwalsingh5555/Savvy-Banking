import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  UserRound,
} from "lucide-react";
import "./Login.css";
export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "reset") {
      setMessage(
        "Password reset needs a connected authentication backend. No email has been sent.",
      );
      return;
    }
    if (mode === "signup") {
      setMessage(
        "Registration is not connected yet. Use the demo preview to explore the dashboard.",
      );
      return;
    }
    navigate("/dashboard");
  }
  function changeMode(next: typeof mode) {
    setMode(next);
    setMessage("");
  }
  return (
    <main className="auth-page">
      <section className="auth-left">
        <div className="auth-content">
          <Link
            className="auth-brand"
            to="/dashboard"
            aria-label="Savvy Banking home"
          >
            <span>
              <Landmark size={31} />
            </span>
            <strong>
              Savvy <em>Banking</em>
            </strong>
          </Link>
          <header className="auth-heading">
            <h1>
              {mode === "login"
                ? "Welcome back"
                : mode === "signup"
                  ? "Create your account"
                  : "Forgot password?"}
            </h1>
            <p>
              {mode === "login"
                ? "Sign in to continue to your workspace"
                : mode === "signup"
                  ? "Start your journey with Savvy Banking"
                  : "Enter your email to request a password reset"}
            </p>
          </header>
          {mode !== "reset" && (
            <>
              <div className="auth-social">
                <button
                  type="button"
                  onClick={() =>
                    setMessage(
                      "Google sign-in is not connected in this UI preview.",
                    )
                  }
                >
                  <span className="google-mark">G</span>Google
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMessage(
                      "GitHub sign-in is not connected in this UI preview.",
                    )
                  }
                >
                  <span aria-hidden="true" className="github-mark">
                    ◉
                  </span>
                  GitHub
                </button>
              </div>
              <div className="auth-divider">
                <span />
                {mode === "signup"
                  ? "or register with email"
                  : "or sign in with email"}
                <span />
              </div>
            </>
          )}
          <form onSubmit={submit}>
            {mode === "signup" && (
              <div className="auth-field">
                <label htmlFor="auth-name">FULL NAME</label>
                <div className="auth-input">
                  <UserRound size={17} />
                  <input
                    id="auth-name"
                    name="name"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                  />
                </div>
              </div>
            )}
            <div className="auth-field">
              <label htmlFor="auth-email">EMAIL ADDRESS</label>
              <div className="auth-input">
                <Mail size={17} />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            {mode !== "reset" && (
              <>
                <div className="auth-field">
                  <div className="auth-label-row">
                    <label htmlFor="auth-password">PASSWORD</label>
                    {mode === "login" && (
                      <button type="button" onClick={() => changeMode("reset")}>
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="auth-input">
                    <LockKeyhole size={17} />
                    <input
                      id="auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      autoComplete={
                        mode === "signup" ? "new-password" : "current-password"
                      }
                      required
                      minLength={8}
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <label className="auth-remember">
                  <input type="checkbox" defaultChecked />
                  Keep me signed in
                </label>
              </>
            )}
            {message && (
              <p className="auth-feedback" role="status">
                {message}
              </p>
            )}
            <button className="auth-submit" type="submit">
              {mode === "login"
                ? "Sign In"
                : mode === "signup"
                  ? "Create account"
                  : "Request reset"}
              <ArrowRight size={17} />
            </button>
          </form>
          <div className="auth-switch">
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => {
                    navigate("/signup");
                  }}
                >
                  Create one
                </button>
              </>
            ) : (
              <button onClick={() => changeMode("login")}>
                <ArrowLeft size={14} />
                Back to sign in
              </button>
            )}
          </div>
          <div className="auth-demo">
            <span>UI preview · Authentication is not connected</span>
            <Link to="/dashboard">
              Explore demo dashboard <ArrowRight size={13} />
            </Link>
            <small>
              Use sample details only. Sign In opens the demo dashboard.
            </small>
          </div>
        </div>
        <footer className="auth-copyright">
          © 2026 Savvy Banking. All rights reserved.
        </footer>
      </section>
      <section className="auth-right">
        <div className="auth-pitch">
          <span className="auth-pitch-label">YOUR WORKSPACE. SIMPLIFIED.</span>
          <h2>
            Everything you need to run
            <br />
            your banking business.
          </h2>
          <p>Finance, operations, and analytics unified in one workspace.</p>
          <ul>
            <li>
              <CheckCircle2 size={16} />
              Financial & operational insights in one place
            </li>
            <li>
              <CheckCircle2 size={16} />A dedicated workspace for every team
            </li>
            <li>
              <CheckCircle2 size={16} />
              Customers, loans, and collections at a glance
            </li>
          </ul>
          <div className="auth-quote">
            <p>
              “A clearer view of your banking operations, from everyday
              transactions to the bigger picture.”
            </p>
            <div>
              <span className="auth-quote-avatar">SB</span>
              <div>
                <strong>Savvy Banking</strong>
                <small>Your money, made simple.</small>
              </div>
            </div>
          </div>
          <div className="auth-trust">
            <div>
              <span>US</span>
              <span>AK</span>
              <span>RS</span>
            </div>
            <p>Built for connected banking teams</p>
          </div>
        </div>
        <span className="auth-right-bottom">
          One workspace. More possibilities.
        </span>
      </section>
    </main>
  );
}
