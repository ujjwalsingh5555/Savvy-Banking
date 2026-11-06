import { Link } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import toast from "react-hot-toast";

import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Users,
  Plug,
  Rocket,
} from "lucide-react";

import "./Signup.css";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Calculate a basic password-strength indicator.
  let strength = 0;

  if (password.length >= 8) {
    strength++;
  }

  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
    strength++;
  }

  if (/\d/.test(password)) {
    strength++;
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    strength++;
  }

  if (password.length < 8) {
    strength = Math.min(strength, 1);
  }

  const strengthLabel = password
    ? ["Weak", "Weak", "Fair", "Good", "Strong"][strength]
    : "Use 8+ characters";

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Prevent another request while registration is in progress.
    if (loading) return;

    if (!firstName.trim()) {
      toast.error("First name is required");
      return;
    }

    if (!lastName.trim()) {
      toast.error("Last name is required");
      return;
    }

    if (!email.trim()) {
      toast.error("Email field is required");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Email must contain @");
      return;
    }

    if (!password.trim()) {
      toast.error("Password field is required");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must contain at least 8 characters");
      return;
    }

    // Combine both names because the backend expects one name field.
    const name = firstName.trim() + " " + lastName.trim();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name,
            email: email.trim().toLowerCase(),
            password: password,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          data.message || "User registered successfully",
        );

        // Clear the form after successful registration.
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setShowPassword(false);
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration request failed:", error);

      toast.error(
        "Unable to complete registration. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="create-page">
      {/* Left side */}
      <section className="create-intro">
        <div className="create-intro-content">
          <div className="setup-progress">
            <div className="setup-ring">
              <span>
                <Landmark size={27} />
              </span>
            </div>

            <div>
              <h2>Your banking journey starts here</h2>
              <p>Create your Savvy Banking account</p>
            </div>
          </div>

          <div className="setup-grid">
            {(
              [
                [
                  Check,
                  "Create your account",
                  "Start with your name, email and password",
                  true,
                ],
                [
                  Users,
                  "Stay connected",
                  "A workspace built around your banking needs",
                  true,
                ],
                [
                  Plug,
                  "One workspace",
                  "Keep your banking activities together",
                  false,
                ],
                [
                  Rocket,
                  "Get started",
                  "Take the first step with Savvy Banking",
                  false,
                ],
              ] as [LucideIcon, string, string, boolean][]
            ).map(([Icon, title, note, active]) => (
              <div
                className={
                  "setup-card " + (active ? "" : "setup-pending")
                }
                key={title}
              >
                <span>
                  <Icon size={19} />
                </span>

                <h3>{title}</h3>
                <p>{note}</p>
              </div>
            ))}
          </div>

          <h1>Start your banking journey.</h1>

          <div className="create-benefits">
            <span>One workspace</span>
            <i />
            <span>Simple setup</span>
            <i />
            <span>Built for you</span>
          </div>
        </div>
      </section>

      {/* Right side */}
      <section className="create-form-side">
        <div className="create-form-content">
          <Link
            className="auth-brand"
            to="/login"
            aria-label="Savvy Banking"
          >
            <span>
              <Landmark size={31} />
            </span>

            <strong>
              Savvy <em>Banking</em>
            </strong>
          </Link>

          <header className="auth-heading">
            <h1>Create your account</h1>
            <p>Enter your details to get started</p>
          </header>

          <form onSubmit={handleSignup} noValidate>
            <div className="create-name-row">
              <div className="auth-field">
                <label htmlFor="first-name">FIRST NAME</label>

                <div className="auth-input">
                  <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Enter your first name"
                    value={firstName}
                    onChange={(event) =>
                      setFirstName(event.target.value)
                    }
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              

                <div className="auth-input">
                  <input
                    id="last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Enter your last name"
                    value={lastName}
                    onChange={(event) =>
                      setLastName(event.target.value)
                    }
                    disabled={loading}
                    required
                  />
                </div>
              </div>
            

            <div className="auth-field">
              <label htmlFor="create-email">EMAIL ADDRESS</label>

              <div className="auth-input">
                <Mail size={17} />

                <input
                  id="create-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <div className="auth-field create-password-field">
              <label htmlFor="create-password">PASSWORD</label>

              <div className="auth-input">
                <LockKeyhole size={17} />

                <input
                  id="create-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  minLength={8}
                  aria-describedby="password-strength"
                  disabled={loading}
                  required
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  aria-pressed={showPassword}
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

            <div
              className={"password-strength strength-" + strength}
              id="password-strength"
            >
              <div>
                {[1, 2, 3, 4].map((number) => (
                  <i
                    key={number}
                    className={
                      number <= strength ? "filled" : ""
                    }
                  />
                ))}
              </div>

              <span>{strengthLabel}</span>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}

              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </section>
    </main>
  );
}