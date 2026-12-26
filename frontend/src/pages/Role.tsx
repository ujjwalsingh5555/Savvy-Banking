import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  ShieldCheck,
  Save,
  Check,
  Info,
  Sparkles,
  CircleCheck,
  RotateCcw,
  FileText,
} from "lucide-react";

import "../css/Role.css";

export default function RoleCreate() {
  const navigate = useNavigate();

  // =====================================
  // STATE MANAGEMENT START
  // =====================================

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);

  // =====================================
  // STATE MANAGEMENT END
  // =====================================

  // =====================================
  // RESET FORM
  // =====================================

  function resetForm() {
    setName("");
    setDescription("");
    setIsActive(true);
  }

  // =====================================
  // CREATE ROLE API START
  // =====================================

  async function handleCreateRole(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    // STEP 1: Validate role name
    if (!name.trim()) {
      toast.error("Role name is required");
      return;
    }

    setLoading(true);

    try {
      // STEP 2: Call backend API
      const response = await fetch(
        "http://localhost:5000/api/role-create",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name.trim(),
            description: description.trim(),
            isActive: isActive,
          }),
        }
      );

      // STEP 3: Read API response
      const data = await response.json();

      // STEP 4: Handle successful creation
      if (response.ok && data.success === true) {
        toast.success(
          data.message || "Role created successfully"
        );

        resetForm();

      } else {
        // STEP 5: Handle errors
        toast.error(
          data.message || "Unable to create role"
        );
      }

    } catch (error) {
      console.error("Role creation error:", error);

      toast.error(
        "Unable to connect to server"
      );

    } finally {
      setLoading(false);
    }
  }

  // =====================================
  // CREATE ROLE API END
  // =====================================

  return (
    <main className="rc-page">

      {/* =====================================
          PAGE HEADING START
      ===================================== */}

      <div className="rc-page-heading">

        <div>
          <h1>Create Role</h1>

          <p>
            Create and manage roles for your banking workspace
          </p>
        </div>

      </div>

      {/* PAGE HEADING END */}


      {/* =====================================
          ROLE CREATION FORM START
      ===================================== */}

      <form
        id="create-role-form"
        onSubmit={handleCreateRole}
        noValidate
      >

        <div className="rc-content-grid">

          {/* =====================================
              LEFT SIDE FORM CARD START
          ===================================== */}

          <section className="rc-form-card">

            {/* CARD HEADER */}

            <div className="rc-card-title">

              <div className="rc-section-heading">

                <span className="rc-section-heading-icon">
                  <FileText size={19} />
                </span>

                <div>
                  <h2>Role Information</h2>

                  <p>
                    Enter the basic information for your new role.
                  </p>
                </div>

              </div>

              <span className="rc-required-text">
                * Required field
              </span>

            </div>


            {/* =====================================
                FORM FIELDS START
            ===================================== */}

            <div className="rc-form-grid">

              {/* ROLE NAME */}

              <div className="rc-field">

                <label htmlFor="role-name">
                  ROLE NAME <span>*</span>
                </label>

                <input
                  id="role-name"
                  name="name"
                  type="text"
                  placeholder="e.g. Branch Manager"
                  autoComplete="off"
                  value={name}
                  onChange={function (event) {
                    setName(event.target.value);
                  }}
                  maxLength={80}
                  disabled={loading}
                  required
                />

              </div>


              {/* CURRENT STATUS */}

              <div className="rc-field">

                <label>
                  CURRENT STATUS
                </label>

                <div className="rc-readonly-status">

                  <span
                    className={
                      isActive
                        ? "rc-status-dot active"
                        : "rc-status-dot inactive"
                    }
                  />

                  <span>
                    {isActive ? "Active" : "Inactive"}
                  </span>

                </div>

              </div>


              {/* DESCRIPTION */}

              <div className="rc-field rc-full-width">

                <label htmlFor="role-description">
                  DESCRIPTION
                </label>

                <textarea
                  id="role-description"
                  name="description"
                  placeholder="Describe the role and its responsibilities..."
                  rows={5}
                  value={description}
                  onChange={function (event) {
                    setDescription(event.target.value);
                  }}
                  maxLength={500}
                  disabled={loading}
                />

                <div className="rc-field-footer">

                  <span>
                    Briefly describe the purpose of this role.
                  </span>

                  <span>
                    {description.length}/500
                  </span>

                </div>

              </div>

            </div>

            {/* FORM FIELDS END */}


            {/* INFORMATION STRIP */}

            <div className="rc-info-strip">

              <Info size={18} />

              <span>
                Role name must be unique.
                Creation and update dates will be
                managed automatically by the system.
              </span>

            </div>

          </section>

          {/* LEFT SIDE FORM CARD END */}


          {/* =====================================
              RIGHT SIDE PANEL START
          ===================================== */}

          <aside className="rc-side-panel">

            {/* =====================================
                ROLE STATUS CARD
            ===================================== */}

            <section className="rc-status-card">

              <h2>Role Status</h2>

              {/* ACTIVE OPTION */}

              <label
                className={
                  "rc-status-option " +
                  (isActive ? "selected" : "")
                }
              >

                <input
                  type="radio"
                  name="roleStatus"
                  value="active"
                  checked={isActive}
                  onChange={function () {
                    setIsActive(true);
                  }}
                  disabled={loading}
                />

                <span
                  className="rc-radio-custom"
                  aria-hidden="true"
                />

                <span>Active</span>

              </label>


              {/* INACTIVE OPTION */}

              <label
                className={
                  "rc-status-option " +
                  (!isActive ? "selected" : "")
                }
              >

                <input
                  type="radio"
                  name="roleStatus"
                  value="inactive"
                  checked={!isActive}
                  onChange={function () {
                    setIsActive(false);
                  }}
                  disabled={loading}
                />

                <span
                  className="rc-radio-custom"
                  aria-hidden="true"
                />

                <span>Inactive</span>

              </label>

            </section>


            {/* =====================================
                ROLE GUIDELINES
            ===================================== */}

            <section className="rc-suggestion-card">

              <div className="rc-suggestion-heading">

                <Sparkles size={18} />

                <h3>Role Guidelines</h3>

              </div>

              <p>
                Use a clear and meaningful role name,
                such as Administrator, Branch Manager,
                Loan Officer, or Accountant.
              </p>

              <div className="rc-suggestion-note">

                <CircleCheck size={17} />

                <span>
                  Permissions can be assigned through
                  the Permission Management module.
                </span>

              </div>

            </section>


            {/* =====================================
                LIVE ROLE PREVIEW
            ===================================== */}

            <section className="rc-preview-card">

              <h2>Live Role Preview</h2>

              <div className="rc-preview-body">

                <div className="rc-preview-icon">
                  <ShieldCheck size={22} />
                </div>

                <div className="rc-preview-details">

                  <strong>
                    {name.trim() || "Role Name"}
                  </strong>

                  <p>
                    {description.trim() ||
                      "Your role description will appear here."}
                  </p>

                  <span
                    className={
                      "rc-preview-badge " +
                      (isActive ? "active" : "inactive")
                    }
                  >
                    {isActive ? "Active" : "Inactive"}
                  </span>

                </div>

              </div>

            </section>

          </aside>

          {/* RIGHT SIDE PANEL END */}

        </div>


        {/* =====================================
            BOTTOM ACTION BAR START
        ===================================== */}

        <div className="rc-bottom-bar">

          {/* CANCEL BUTTON */}

          <button
            type="button"
            className="rc-cancel-btn"
            onClick={function () {
              navigate(-1);
            }}
            disabled={loading}
          >
            Cancel
          </button>


          <div className="rc-bottom-actions">

            {/* RESET BUTTON */}

            <button
              type="button"
              className="rc-reset-btn"
              onClick={resetForm}
              disabled={loading}
            >
              <RotateCcw size={16} />
              Reset
            </button>


            {/* CREATE ROLE BUTTON */}

            <button
              type="submit"
              className="rc-submit-btn"
              disabled={loading}
            >

              {loading ? (
                <>
                  <Save size={17} />
                  Creating...
                </>
              ) : (
                <>
                  <Check size={18} />
                  Create Role
                </>
              )}

            </button>

          </div>

        </div>

        {/* BOTTOM ACTION BAR END */}

      </form>

      {/* ROLE CREATION FORM END */}

    </main>
  );
}