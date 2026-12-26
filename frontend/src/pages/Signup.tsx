
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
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
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

import "../css/Signup.css";

// Backend API URL
const API_URL = "http://localhost:5000";

// Role ka TypeScript interface
interface Role {
  _id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export default function Signup() {
  // Form states
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Role states
  const [roles, setRoles] = useState<Role[]>([]);
  const [roleId, setRoleId] = useState("");
  const [rolesLoading, setRolesLoading] = useState(true);
  const [rolesError, setRolesError] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const roleOptionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ====================================
  // FETCH ROLES FROM DATABASE
  // ====================================
  useEffect(function () {
    const controller = new AbortController();

    async function fetchRoles() {
      try {
        setRolesLoading(true);
        setRolesError(false);
        const response = await fetch(
          `${API_URL}/api/get-role`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch roles");
        }

        const data = await response.json();
        // Backend response: { success, message, data: roles }
        setRoles(Array.isArray(data.data) ? data.data : []);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Role fetch failed:", error);
        setRolesError(true);
        toast.error("Unable to load roles");

      } finally {
        if (!controller.signal.aborted) {
          setRolesLoading(false);
        }
      }
    }

    fetchRoles();

    return function () {
      controller.abort();
    };
  }, []);

  // Close dropdown on outside click or Escape
setRoles



  function selectRole(id: string) {
    setRoleId(id);
    setRoleOpen(false);
    roleDropdownRef.current?.querySelector<HTMLButtonElement>(".custom-role-trigger")?.focus();



  }

  function handleRoleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!roleOpen || roles.length === 0) return;

    const activeIndex = roleOptionRefs.current.findIndex(
      function (button) { return button === document.activeElement; }
    );

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = activeIndex === -1
        ? (direction === 1 ? 0 : roles.length - 1)
        : (activeIndex + direction + roles.length) % roles.length;
      roleOptionRefs.current[next]?.focus();
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setRoleOpen(false);
      roleDropdownRef.current?.querySelector<HTMLButtonElement>(".custom-role-trigger")?.focus();
    }
  }

  // ====================================
  // PASSWORD STRENGTH
  // ====================================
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

  // ====================================
  // SIGNUP FORM SUBMIT
  // ====================================
  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading === true) {
      return;
    }

    if (!firstName.trim()) {
      toast.error("First name is required");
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

    if (!roleId) {
      toast.error("Please select a role");
      return;
    }

    if (!password.trim()) {
      toast.error("Password field is required");
      return;
    }

    if (password.length < 8) {
      toast.error(
        "Password must contain at least 8 characters"
      );
      return;
    }

    const name = firstName.trim();
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name,
            email: email.trim().toLowerCase(),
            password: password,
            roleId: roleId,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          data.message || "User registered successfully"
        );

        // Reset form
        setFirstName("");
        setEmail("");
        setPassword("");
        setRoleId("");
        setShowPassword(false);
      } else 
        {
        toast.error(
          data.message || "Registration failed"
        );
      }

    }
     catch (error) {
      console.error(
        "Registration request failed:",
        error
      );

      toast.error(
        "Unable to connect to server"
      );

    } finally {
      // API success ho ya error, loading band karo
      setLoading(false);
    }
  }

  // ====================================
  // SETUP CARDS - ARRAY OF OBJECTS
  // ====================================
  const cards = [
    {
      icon: Check,
      title: "Create your account",
      note: "Start with your name, email and password",
      active: true,
    },
    {
      icon: Users,
      title: "Stay connected",
      note: "A workspace built around your banking needs",
      active: true,
    },
    {
      icon: Plug,
      title: "One workspace",
      note: "Keep your banking activities together",
      active: false,
    },
    {
      icon: Rocket,
      title: "Get started",
      note: "Take the first step with Savvy Banking",
      active: false,
    },
  ];

  return (
    <main className="create-page">
      {/* LEFT SIDE */}
      <section className="create-intro">
        <div className="create-intro-content">
          <div className="setup-progress">
            <div className="setup-ring">
              <span>
                <Landmark size={27} />
              </span>
            </div>

            <div>
              <h2>
                Your banking journey starts here
              </h2>
              <p>
                Create your Savvy Banking account
              </p>
            </div>
          </div>

          <div className="setup-grid">
            {cards.map(function (card) {
              const Icon = card.icon;

              return (
                <div
                  className={
                    "setup-card " +
                    (card.active ? "" : "setup-pending")
                  }
                  key={card.title}
                >
                  <span>
                    <Icon size={19} />
                  </span>

                  <h3>{card.title}</h3>
                  <p>{card.note}</p>
                </div>
              );
            })}
          </div>

          <h1>
            Start your banking journey.
          </h1>

          <div className="create-benefits">
            <span>One workspace</span>
            <i />
            <span>Simple setup</span>
            <i />
            <span>Built for you</span>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE */}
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
            <p>
              Enter your details to get started
            </p>
          </header>

          <form
            onSubmit={handleSignup}
            noValidate
          >
            {/* FIRST NAME */}
            <div className="create-name-row">
              <div className="auth-field">
                <label htmlFor="first-name">
                  FIRST NAME
                </label>

                <div className="auth-input">
                  <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Enter your first name"
                    value={firstName}
                    onChange={function (event) {
                      setFirstName(event.target.value);
                    }}
                    disabled={loading === true}
                    required
                  />
                </div>
              </div>
            </div>

            {/* EMAIL */}
            <div className="auth-field">
              <label htmlFor="create-email">
                EMAIL ADDRESS
              </label>

              <div className="auth-input">
                <Mail size={17} />

                <input
                  id="create-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={function (event) {
                    setEmail(event.target.value);
                  }}
                  disabled={loading === true}
                  required
                />
              </div>
            </div>

            {/* ROLE DROPDOWN - Custom design, same green theme */}
            <div className="auth-field role-field">
              <label id="create-role-label" htmlFor="create-role">
                SELECT ROLE <span className="role-required">*</span>
              </label>

              <div
                className="custom-role-dropdown"
                ref={roleDropdownRef}
                onKeyDown={handleRoleKeyDown}
              >
                <button
                  type="button"
                  id="create-role"
                  className={"custom-role-trigger " + (roleOpen ? "role-open" : "")}
                  aria-haspopup="listbox"
                  aria-expanded={roleOpen}
                  aria-controls="role-options"
                  aria-labelledby="create-role-label create-role-value"
                  disabled={loading || rolesLoading || rolesError || roles.length === 0}
                  onClick={function () { setRoleOpen(!roleOpen); }}
                >
                  <ShieldCheck size={19} className="role-icon" />
                  <span id="create-role-value" className={roleId ? "role-selected" : "role-placeholder"}>
                    {rolesLoading
                      ? "Loading roles..."
                      : rolesError
                      ? "Unable to load roles"
                      : roles.find(function (role) { return role._id === roleId; })?.name
                        || (roles.length === 0 ? "No roles available" : "Select your role")}
                  </span>
                  <ChevronDown size={18} className="role-arrow" aria-hidden="true" />
                </button>

                {roleOpen && 
                (
                  <div
                    className="custom-role-options"
                    id="role-options"
                    role="listbox"
                    aria-labelledby="create-role-label">
                    {roles.map(function (role, index) {
                      return (
                        <button
                          type="button"
                          role="option"
                          aria-selected={roleId === role._id}
                          key={role._id}
                          ref={function (element) { roleOptionRefs.current[index] = element; }}
                          className={"custom-role-option " + (roleId === role._id ? "option-selected" : "")}
                          onClick={function () { selectRole(role._id); }}
                        >
                          <span>{role.name}</span>
                          {roleId === role._id && <Check size={17} />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <input type="hidden" name="roleId" value={roleId} />
            </div>

            {/* PASSWORD */}
            <div className="auth-field create-password-field">
              <label htmlFor="create-password">
                PASSWORD
              </label>

              <div className="auth-input">
                <LockKeyhole size={17} />

                <input
                  id="create-password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={function (event) {
                    setPassword(event.target.value);
                  }}
                  minLength={8}
                  aria-describedby="password-strength"
                  disabled={loading === true}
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
                  onClick={function () {
                    setShowPassword(!showPassword);
                  }}
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* PASSWORD STRENGTH */}
            <div
              className={
                "password-strength strength-" +
                strength
              }
              id="password-strength"
            >
              <div>
                {[1, 2, 3, 4].map(
                  function (number) {
                    return (
                      <i
                        key={number}
                        className={
                          number <= strength ? "filled" : ""
                        }
                      />
                    );
                  }
                )}
              </div>

              <span>{strengthLabel}</span>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="auth-submit"
              disabled={
                loading === true ||
                rolesLoading === true ||
                rolesError === true ||
                roles.length === 0
              }
            >
              {loading === true
                ? "Creating account..."
                : "Create Account"}

              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
