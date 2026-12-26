
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";

import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import "../css/Login.css";

export default function Login() {
  const navigate = useNavigate();

  // ====================================
  // STATE MANAGEMENT START
  // ====================================

  const [showPassword, setShowPassword] = useState(false);

  const [mode, setMode] = useState<"login" | "reset">("login");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // ====================================
  // STATE MANAGEMENT END
  // ====================================


  // ====================================
  // LOGIN FUNCTION START
  // ====================================

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Prevent multiple requests
    if (loading) return;

    // Forgot password
    if (mode === "reset") {
      toast.error("Password reset is not connected yet");
      return;
    }

    // Validate email
    if (!email.trim()) {
      toast.error("Email field is required");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Email must contain @");
      return;
    }

    // Validate password
    if (!password.trim()) {
      toast.error("Password field is required");
      return;
    }

    // Start loading
    setLoading(true);

    try {
      // STEP 1: Call backend login API
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      );

      // STEP 2: Convert backend response into JSON
      const data = await response.json();

      // STEP 3: Check login result
      if (!response.ok || data.success !== true) {
        toast.error(
          data.message || "Invalid email or password"
        );
        return;
      }
      // STEP 6: Show success message
      toast.success(data.message || "Login successful");

      // STEP 7: Redirect to dashboard
      navigate("/dashboard", { replace: true });

    } catch (error) {
      console.error("Login request failed:", error);

      toast.error(
        "Unable to connect to server. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  // ====================================
  // LOGIN FUNCTION END
  // ====================================


  // ====================================
  // CHANGE MODE FUNCTION
  // ====================================

  function changeMode(next: "login" | "reset") {
    setMode(next);
    setPassword("");
  }


  return (
    <main className="auth-page">

      {/* ====================================
          LEFT SECTION START
      ==================================== */}

      <section className="auth-left">

        <div className="auth-content">

          {/* BRAND */}

          <Link
            className="auth-brand"
            to="/login"
            aria-label="Savvy Banking home"
          >
            <span>
              <Landmark size={31} />
            </span>

            <strong>
              Savvy <em>Banking</em>
            </strong>
          </Link>


          {/* HEADING */}

          <header className="auth-heading">

            <h1>
              {mode === "login"
                ? "Welcome back"
                : "Forgot password?"}
            </h1>

            <p>
              {mode === "login"
                ? "Sign in to continue to your workspace"
                : "Enter your email to request a password reset"}
            </p>

          </header>


          {/* SOCIAL LOGIN START */}

          {mode === "login" && (
            <>
              <div className="auth-social">

                {/* GOOGLE LOGIN */}

                <button
                  type="button"
                  onClick={() =>
                    toast.error(
                      "Google sign-in is not connected yet"
                    )
                  }
                >
                  <span className="google-mark">G</span>
                  Google
                </button>


                {/* GITHUB LOGIN */}

                <button
                  type="button"
                  onClick={() =>
                    toast.error(
                      "GitHub sign-in is not connected yet"
                    )
                  }
                >
                  <span
                    aria-hidden="true"
                    className="github-mark"
                  >
                    ◉
                  </span>
                  GitHub
                </button>

              </div>


              {/* DIVIDER */}

              <div className="auth-divider">
                <span />
                or sign in with email
                <span />
              </div>
            </>
          )}

          {/* SOCIAL LOGIN END */}


          {/* ====================================
              LOGIN FORM START
          ==================================== */}

          <form onSubmit={submit} noValidate>

            {/* EMAIL FIELD */}

            <div className="auth-field">

              <label htmlFor="auth-email">
                EMAIL ADDRESS
              </label>

              <div className="auth-input">

                <Mail size={17} />

                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  disabled={loading}
                  required
                />

              </div>
            </div>


            {/* PASSWORD FIELD START */}

            {mode === "login" && (
              <>

                <div className="auth-field">

                  <div className="auth-label-row">

                    <label htmlFor="auth-password">
                      PASSWORD
                    </label>

                    {/* FORGOT PASSWORD */}

                    <button
                      type="button"
                      onClick={() =>
                        changeMode("reset")
                      }
                    >
                      Forgot password?
                    </button>

                  </div>


                  <div className="auth-input">

                    <LockKeyhole size={17} />

                    <input
                      id="auth-password"
                      name="password"
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="••••••••"
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      disabled={loading}
                      required
                    />


                    {/* SHOW / HIDE PASSWORD */}

                    <button
                      type="button"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      aria-pressed={showPassword}
                      disabled={loading}
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>

                  </div>
                </div>


                {/* KEEP ME SIGNED IN */}

                <label className="auth-remember">

                  <input
                    type="checkbox"
                    defaultChecked
                  />

                  Keep me signed in

                </label>

              </>
            )}

            {/* PASSWORD FIELD END */}


            {/* SUBMIT BUTTON */}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >

              {loading
                ? "Signing In..."
                : mode === "login"
                  ? "Sign In"
                  : "Request reset"}

              <ArrowRight size={17} />

            </button>

          </form>

          {/* ====================================
              LOGIN FORM END
          ==================================== */}


          {/* SWITCH LOGIN / SIGNUP */}

          <div className="auth-switch">

            {mode === "login" ? (
              <>
                Don't have an account?{" "}

                <button
                  type="button"
                  onClick={() =>
                    navigate("/signup")
                  }
                >
                  Create one
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() =>
                  changeMode("login")
                }
              >
                <ArrowLeft size={14} />
                Back to sign in
              </button>
            )}

          </div>

        </div>


        {/* COPYRIGHT */}

        <footer className="auth-copyright">
          © 2026 Savvy Banking. All rights reserved.
        </footer>

      </section>

      {/* ====================================
          LEFT SECTION END
      ==================================== */}



      {/* ====================================
          RIGHT SECTION START
      ==================================== */}

      <section className="auth-right">

        <div className="auth-pitch">

          <span className="auth-pitch-label">
            YOUR WORKSPACE. SIMPLIFIED.
          </span>

          <h2>
            Everything you need to run
            <br />
            your banking business.
          </h2>

          <p>
            Finance, operations, and analytics unified
            in one workspace.
          </p>


          {/* FEATURES */}

          <ul>

            <li>
              <CheckCircle2 size={16} />
              Financial & operational insights in one place
            </li>

            <li>
              <CheckCircle2 size={16} />
              A dedicated workspace for every team
            </li>

            <li>
              <CheckCircle2 size={16} />
              Customers, loans, and collections at a glance
            </li>

          </ul>


          {/* QUOTE */}

          <div className="auth-quote">

            <p>
              “A clearer view of your banking operations,
              from everyday transactions to the bigger picture.”
            </p>

            <div>

              <span className="auth-quote-avatar">
                SB
              </span>

              <div>
                <strong>Savvy Banking</strong>
                <small>Your money, made simple.</small>
              </div>

            </div>

          </div>


          {/* TRUST */}

          <div className="auth-trust">

            <div>
              <span>US</span>
              <span>AK</span>
              <span>RS</span>
            </div>

            <p>
              Built for connected banking teams
            </p>

          </div>

        </div>


        <span className="auth-right-bottom">
          One workspace. More possibilities.
        </span>

      </section>

      {/* ====================================
          RIGHT SECTION END
      ==================================== */}

    </main>
  );
}
