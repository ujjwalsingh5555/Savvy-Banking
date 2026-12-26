import { useState } from "react";
import type { FormEvent } from "react";
import {
    FileText,
    Info,
    Lightbulb,
    ShieldCheck,
    RotateCcw,
    Save
} from "lucide-react";
import toast from "react-hot-toast";
import "../css/Role.css";

export default function DocumentCreate()
{
    const [documentName, setdocumentname] = useState("");
    const [description, setDescription] = useState("");
    const [isRequired, setisrequired] = useState("");
    const [isActive, setisactive] = useState("");
    const [loading, setLoading] = useState(false);

    // STEP 1: Reset form
    function resetForm() {
        setdocumentname("");
        setDescription("");
        setisrequired("");
        setisactive("");

    }

    // STEP 2: Submit form
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        // STEP 3: Validate document name
        if (!documentName.trim()) {
            toast.error("Document name is required");
            return;
        }


        // STEP 4: Validate isRequired
        if (isRequired !== "true" && isRequired !== "false") {
            toast.error("Please select document requirement");
            return;
        }
        // STEP 5: Validate isActive
        if (isActive !== "true" && isActive !== "false") {
            toast.error("Please select document status");
            return;
        }
        try {
            setLoading(true);
            // STEP 6: Call backend API
            const response = await fetch(
                "http://localhost:5000/api/cretedoc",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer MicroBanking@2026"
                    },
                    body: JSON.stringify({
                        documentName: documentName.trim(),
                        description: description.trim(),
                        isRequired: isRequired === "true",
                        isActive: isActive === "true"
                    })
                }
            );

            // STEP 7: Read API response
            const data = await response.json();
            // STEP 8: Validate API response
            if (!response.ok || data.success !== true) {
                toast.error(
                    data.message || "Unable to create document"
                );
                return;
            }


            // STEP 9: Display success message
            toast.success(
                data.message || "Document created successfully"
            );


            // STEP 10: Reset form
            resetForm();
        } catch (error) {
            toast.error("Unable to create document");
        } finally {
            setLoading(false);

        }

    }
    return (

    <main className="rc-page">
        {/* TOP BREADCRUMB */}
        <div className="rc-topbar">
            <strong>DOCUMENT MANAGEMENT</strong>
            <div className="rc-breadcrumb">
                <span>Masters</span>
                <span>/</span>
                <span>Documents</span>
                <span>/</span>
                <strong>Create Document</strong>
            </div>
        </div>
        {/* PAGE HEADING */}
        <div className="rc-page-heading">
            <div>
                <h1>Create Document Master</h1>
                <p>
                    Manage document requirements for loan applications.
                </p>
            </div>

        </div>


        <form onSubmit={handleSubmit} noValidate>
            <div className="rc-content-grid">
                {/* LEFT SIDE FORM */}
                <section className="rc-form-card">

                    <div className="rc-card-title">

                        <div className="rc-section-heading">

                            <div className="rc-section-heading-icon">

                                <FileText size={21} />

                            </div>

                            <div>

                                <h2>Document Details</h2>

                                <p>Enter basic document information</p>

                            </div>

                        </div>

                        <span className="rc-required-text">
                            * Required fields
                        </span>

                    </div>


                    <div className="rc-form-grid">


                        {/* DOCUMENT NAME */}

                        <div className="rc-field rc-full-width">

                            <label htmlFor="documentName">

                                Document Name <span>*</span>

                            </label>

                            <input
                                id="documentName"
                                type="text"
                                placeholder="e.g. Aadhaar Card"
                                value={documentName}
                                onChange={(e) =>
                                    setdocumentname(e.target.value)
                                }
                            />

                        </div>


                        {/* DOCUMENT REQUIREMENT */}

                        <div className="rc-field rc-full-width">

                            <label id="requirementLabel">

                                Document Requirement <span>*</span>

                            </label>

                            <div
                                role="group"
                                aria-labelledby="requirementLabel"
                            >

                                <label
                                    className={`rc-status-option ${
                                        isRequired === "true"
                                            ? "selected"
                                            : ""
                                    }`}
                                >

                                    <input
                                        type="radio"
                                        name="isRequired"
                                        value="true"
                                        checked={isRequired === "true"}
                                        onChange={(e) =>
                                            setisrequired(e.target.value)
                                        }
                                    />

                                    <span className="rc-radio-custom"></span>

                                    Mandatory Document

                                </label>


                                <label
                                    className={`rc-status-option ${
                                        isRequired === "false"
                                            ? "selected"
                                            : ""
                                    }`}
                                >

                                    <input
                                        type="radio"
                                        name="isRequired"
                                        value="false"
                                        checked={isRequired === "false"}
                                        onChange={(e) =>
                                            setisrequired(e.target.value)
                                        }
                                    />

                                    <span className="rc-radio-custom"></span>

                                    Optional Document

                                </label>

                            </div>

                        </div>


                        {/* DESCRIPTION */}

                        <div className="rc-field rc-full-width">

                            <label htmlFor="description">
                                Description
                            </label>

                            <textarea
                                id="description"
                                placeholder="Enter document description"
                                value={description}
                                maxLength={250}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                            />

                            <div className="rc-field-footer">

                                <span>
                                    Describe the purpose of this document.
                                </span>

                                <span>
                                    {description.length}/250
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* INFORMATION STRIP */}

                    <div className="rc-info-strip">

                        <Info size={17} />

                        <span>
                            Active documents will automatically appear
                            in the loan application form when it loads
                            the document master.
                        </span>

                    </div>

                </section>


                {/* RIGHT SIDE PANEL */}

                <aside className="rc-side-panel">


                    {/* DOCUMENT STATUS CARD */}

                    <section className="rc-status-card">

                        <h2>Document Status *</h2>


                        {/* ACTIVE STATUS */}

                        <label
                            className={`rc-status-option ${
                                isActive === "true"
                                    ? "selected"
                                    : ""
                            }`}
                        >

                            <input
                                type="radio"
                                name="isActive"
                                value="true"
                                checked={isActive === "true"}
                                onChange={(e) =>
                                    setisactive(e.target.value)
                                }
                            />

                            <span className="rc-radio-custom"></span>

                            Active

                        </label>


                        {/* INACTIVE STATUS */}

                        <label
                            className={`rc-status-option ${
                                isActive === "false"
                                    ? "selected"
                                    : ""
                            }`}
                        >

                            <input
                                type="radio"
                                name="isActive"
                                value="false"
                                checked={isActive === "false"}
                                onChange={(e) =>
                                    setisactive(e.target.value)
                                }
                            />

                            <span className="rc-radio-custom"></span>

                            Inactive

                        </label>

                    </section>


                    {/* DOCUMENT GUIDELINES */}

                    <section className="rc-suggestion-card">

                        <div className="rc-suggestion-heading">

                            <Lightbulb size={19} />

                            <h3>Document Guidelines</h3>

                        </div>

                        <p>
                            Enter a unique document name.
                        </p>

                        <p>
                            Select whether the document is mandatory
                            or optional.
                        </p>

                        <p>
                            Inactive documents will not appear in
                            new loan application forms.
                        </p>


                        <div className="rc-suggestion-note">

                            <ShieldCheck size={18} />

                            <span>
                                Actual customer documents will be
                                uploaded during the loan application.
                            </span>

                        </div>

                    </section>


                    {/* LIVE DOCUMENT PREVIEW */}

                    <section className="rc-preview-card">

                        <h2>Document Preview</h2>

                        <div className="rc-preview-body">

                            <div className="rc-preview-icon">

                                <FileText size={21} />

                            </div>

                            <div className="rc-preview-details">

                                <strong>
                                    {documentName || "Document Name"}
                                </strong>

                                <p>
                                    {description || "No description added"}
                                </p>

                                <p>
                                    Requirement:{" "}

                                    {isRequired === ""
                                        ? "Not selected"
                                        : isRequired === "true"
                                            ? "Mandatory"
                                            : "Optional"}
                                </p>


                                {isActive !== "" && (

                                    <span
                                        className={`rc-preview-badge ${
                                            isActive === "true"
                                                ? "active"
                                                : "inactive"
                                        }`}
                                    >

                                        {isActive === "true"
                                            ? "Active"
                                            : "Inactive"}

                                    </span>

                                )}

                            </div>

                        </div>

                    </section>

                </aside>

            </div>


            {/* BOTTOM ACTION BAR */}

            <div className="rc-bottom-bar">

                <span className="rc-required-text">
                    * Fields are mandatory
                </span>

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


                    {/* CREATE BUTTON */}

                    <button
                        type="submit"
                        className="rc-submit-btn"
                        disabled={loading}
                    >

                        <Save size={16} />

                        {loading
                            ? "Creating..."
                            : "Create Document"}

                    </button>

                </div>

            </div>

        </form>

    </main>

);
}