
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

import "./Role.css";

export default function PermissionCreate() {

  const navigate = useNavigate();

  // =====================================
  // STATE MANAGEMENT START
  // =====================================

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [module, setModule] = useState("");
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
    setCode("");
    setModule("");
    setDescription("");
    setIsActive(true);

  }


  // =====================================
  // CREATE PERMISSION API START
  // =====================================

  async function handleCreatePermission(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    if (loading) return;


    // STEP 1: Validate permission name

    if (!name.trim()) {

      toast.error("Permission name is required");

      return;
    }


    // STEP 2: Validate permission code

    if (!code.trim()) {

      toast.error("Permission code is required");

      return;
    }


    // STEP 3: Validate module

    if (!module.trim()) {

      toast.error("Module is required");

      return;
    }


    // STEP 4: Validate description

    if (!description.trim()) {

      toast.error("Description is required");

      return;
    }
    // STEP 6: Start loading

    setLoading(true);


    try {

      // STEP 7: Call backend API

      const response = await fetch(
        "http://localhost:5000/api/create-permission",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            name: name.trim(),
            code: code.trim().toLowerCase(),
            module: module.trim().toLowerCase(),
            description: description.trim(),
            isActive: isActive,

          }),
        }
      );


      // STEP 8: Read API response

      const data = await response.json();


      // STEP 9: Handle successful creation

      if (response.ok && data.success === true) {

        toast.success(
          data.message || "Permission created successfully"
        );

        resetForm();

      } else {

        // STEP 10: Handle backend errors

        toast.error(
          data.message || "Unable to create permission"
        );

      }

    } catch (error) {

      // STEP 11: Handle unexpected errors

      console.error("Permission creation error:", error);

      toast.error(
        "Unable to connect to server"
      );

    } finally {

      // STEP 12: Stop loading

      setLoading(false);

    }
  }

  // =====================================
  // CREATE PERMISSION API END
  // =====================================


  return (

    <main className="rc-page">

      {/* =====================================
          PAGE HEADING START
      ===================================== */}

      <div className="rc-page-heading">

        <div>

          <h1>Create Permission</h1>

          <p>
            Create and manage permissions for your banking workspace
          </p>

        </div>

      </div>

      {/* PAGE HEADING END */}


      {/* =====================================
          PERMISSION CREATION FORM START
      ===================================== */}

      <form
        id="create-permission-form"
        onSubmit={handleCreatePermission}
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

                  <h2>Permission Information</h2>

                  <p>
                    Enter the basic information for your new permission.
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

              {/* PERMISSION NAME */}

              <div className="rc-field">

                <label htmlFor="permission-name">

                  PERMISSION NAME <span>*</span>

                </label>

                <input
                  id="permission-name"
                  name="name"
                  type="text"
                  placeholder="e.g. Create Customer"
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


              {/* PERMISSION CODE */}

              <div className="rc-field">

                <label htmlFor="permission-code">

                  PERMISSION CODE <span>*</span>

                </label>

                <input
                  id="permission-code"
                  name="code"
                  type="text"
                  placeholder="e.g. customer.create"
                  autoComplete="off"
                  value={code}
                  onChange={function (event) {

                    setCode(event.target.value);

                  }}
                  maxLength={100}
                  disabled={loading}
                  required
                />

              </div>


              {/* MODULE NAME */}

              <div className="rc-field">

                <label htmlFor="permission-module">

                  MODULE <span>*</span>

                </label>

                <input
                  id="permission-module"
                  name="module"
                  type="text"
                  placeholder="e.g. customer"
                  autoComplete="off"
                  value={module}
                  onChange={function (event) {

                    setModule(event.target.value);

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

                <label htmlFor="permission-description">

                  DESCRIPTION <span>*</span>

                </label>

                <textarea
                  id="permission-description"
                  name="description"
                  placeholder="Describe the purpose of this permission..."
                  rows={5}
                  value={description}
                  onChange={function (event) {

                    setDescription(event.target.value);

                  }}
                  maxLength={500}
                  disabled={loading}
                  required
                />

                <div className="rc-field-footer">

                  <span>

                    Briefly describe what this permission allows.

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

                Permission code must be unique.
                Use a format such as customer.create,
                loan.approve or transaction.view.

              </span>

            </div>

          </section>

          {/* LEFT SIDE FORM CARD END */}


          {/* =====================================
              RIGHT SIDE PANEL START
          ===================================== */}

          <aside className="rc-side-panel">

            {/* =====================================
                PERMISSION STATUS CARD
            ===================================== */}

            <section className="rc-status-card">

              <h2>Permission Status</h2>


              {/* ACTIVE OPTION */}

              <label
                className={
                  "rc-status-option " +
                  (isActive ? "selected" : "")
                }
              >

                <input
                  type="radio"
                  name="permissionStatus"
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
                  name="permissionStatus"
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
                PERMISSION GUIDELINES
            ===================================== */}

            <section className="rc-suggestion-card">

              <div className="rc-suggestion-heading">

                <Sparkles size={18} />

                <h3>Permission Guidelines</h3>

              </div>

              <p>

                Use a clear permission name and a unique code.
                Follow the module.action naming convention
                for better permission management.

              </p>

              <div className="rc-suggestion-note">

                <CircleCheck size={17} />

                <span>

                  Permissions can be assigned to roles
                  through Role Permission Mapping.

                </span>

              </div>

            </section>


            {/* =====================================
                LIVE PERMISSION PREVIEW
            ===================================== */}

            <section className="rc-preview-card">

              <h2>Live Permission Preview</h2>

              <div className="rc-preview-body">

                <div className="rc-preview-icon">

                  <ShieldCheck size={22} />

                </div>

                <div className="rc-preview-details">

                  <strong>

                    {name.trim() || "Permission Name"}

                  </strong>

                  <p>

                    Code: {code.trim() || "module.action"}

                  </p>

                  <p>

                    Module: {module.trim() || "Module Name"}

                  </p>

                  <p>

                    {description.trim() ||
                      "Your permission description will appear here."}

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


            {/* CREATE PERMISSION BUTTON */}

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

                  Create Permission

                </>

              )}

            </button>

          </div>

        </div>

        {/* BOTTOM ACTION BAR END */}

      </form>

      {/* PERMISSION CREATION FORM END */}

    </main>

  );
}
