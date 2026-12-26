
import { useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import {Landmark,Building2,MapPin,Contact,Save,RotateCcw,CircleCheck,Info} from "lucide-react";
import "../css/Branch.css";

const API_URL = "http://localhost:5000";

export default function BranchCreate() {

    // =====================================
    // STATE MANAGEMENT START
    // =====================================

    const [branchName, setBranchName] = useState("");
    const [branchCode, setBranchCode] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [district, setDistrict] = useState("");
    const [state, setState] = useState("");
    const [pinCode, setPinCode] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [openingDate, setOpeningDate] = useState("");
    const [isActive, setIsActive] = useState(true);

    const [loading, setLoading] = useState(false);

    // =====================================
    // STATE MANAGEMENT END
    // =====================================


    // =====================================
    // RESET FORM START
    // =====================================

    function resetForm() {

        setBranchName("");
        setBranchCode("");
        setAddress("");
        setCity("");
        setDistrict("");
        setState("");
        setPinCode("");
        setPhone("");
        setEmail("");
        setOpeningDate("");
        setIsActive(true);

    }

    // =====================================
    // RESET FORM END
    // =====================================


    // =====================================
    // CREATE BRANCH API START
    // =====================================

    async function handleCreateBranch(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        if (loading) {
            return;
        }


        // STEP 1: Validate branch name

        if (!branchName.trim()) {

            toast.error("Branch name is required");
            return;

        }


        // STEP 2: Validate branch code

        if (!branchCode.trim()) {

            toast.error("Branch code is required");
            return;

        }


        // STEP 3: Validate address

        if (!address.trim()) {

            toast.error("Branch address is required");
            return;

        }


        // STEP 4: Validate city

        if (!city.trim()) {

            toast.error("City is required");
            return;

        }


        // STEP 5: Validate district

        if (!district.trim()) {

            toast.error("District is required");
            return;

        }


        // STEP 6: Validate state

        if (!state.trim()) {

            toast.error("State is required");
            return;

        }


        // STEP 7: Validate pin code

        if (!/^[1-9][0-9]{5}$/.test(pinCode.trim())) {

            toast.error("Enter a valid 6 digit pin code");
            return;

        }


        // STEP 8: Validate phone number

        if (phone !== "") {

            if (!/^[0-9]{10}$/.test(phone.trim())) {

                toast.error("Enter a valid phone number");
                return;

            }

        }


        // STEP 9: Validate email

        if (email !== "") {

            if (!email.includes("@")) {

                toast.error("Enter a valid email");
                return;

            }

        }


        // STEP 10: Validate opening date

        if (!openingDate) {

            toast.error("Opening date is required");
            return;

        }


        // STEP 11: Start loading

        setLoading(true);


        // STEP 12: Call backend API

        try {

            const response = await fetch(
                `${API_URL}/api/create-branch`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer MicroBanking@2026"
                    },

                    body: JSON.stringify({

                        branchName: branchName.trim(),
                        branchCode: branchCode.trim(),
                        address: address.trim(),
                        city: city.trim(),
                        district: district.trim(),
                        state: state.trim(),
                        pinCode: pinCode.trim(),
                        phone: phone.trim(),
                        email: email.trim(),
                        openingDate: openingDate,
                        isActive: isActive

                    })
                }
            );


            // STEP 13: Convert response into JS object

            const data = await response.json();


            // STEP 14: Check backend response

            if (!response.ok || !data.success) {

                toast.error(
                    data.message || "Unable to create branch"
                );

                return;

            }


            // STEP 15: Success message

            toast.success(
                data.message || "Branch created successfully"
            );


            // STEP 16: Reset form

            resetForm();


        } catch (error) {

            console.error("Create Branch Error:", error);

            toast.error("Something went wrong");

        } finally {

            setLoading(false);

        }

    }

    // =====================================
    // CREATE BRANCH API END
    // =====================================


    return (

        <div className="branch-page">

            {/* PAGE HEADER */}

            <div className="branch-page-header">

                <div className="branch-header-left">

                    <div className="branch-header-icon">
                        <Landmark size={28} />
                    </div>

                    <div>

                        <h1>Create Branch</h1>

                        <p>
                            Add and manage your microfinance branches.
                        </p>

                    </div>

                </div>

                <span className="branch-master-badge">
                    Branch Master
                </span>

            </div>


            {/* MAIN FORM CARD */}

            <div className="branch-card">

                <form onSubmit={handleCreateBranch}>

                    <fieldset
                        className="branch-form-fieldset"
                        disabled={loading}
                    >

                        {/* BRANCH INFORMATION */}

                        <section className="branch-section">

                            <div className="branch-section-heading">

                                <Building2 size={21} />

                                <div>

                                    <h2>Branch Information</h2>

                                    <p>
                                        Enter basic details of the branch.
                                    </p>

                                </div>

                            </div>


                            <div className="branch-form-grid">

                                {/* Branch Name */}

                                <div className="branch-form-group">

                                    <label htmlFor="branchName">
                                        Branch Name
                                        <span> *</span>
                                    </label>

                                    <input
                                        id="branchName"
                                        name="branchName"
                                        type="text"
                                        placeholder="Enter branch name"
                                        value={branchName}
                                        onChange={function (event) {
                                            setBranchName(event.target.value);
                                        }}
                                        required
                                    />

                                </div>


                                {/* Branch Code */}

                                <div className="branch-form-group">

                                    <label htmlFor="branchCode">
                                        Branch Code
                                        <span> *</span>
                                    </label>

                                    <input
                                        id="branchCode"
                                        name="branchCode"
                                        type="text"
                                        placeholder="e.g. LKO001"
                                        value={branchCode}
                                        onChange={function (event) {
                                            setBranchCode(
                                                event.target.value.toUpperCase()
                                            );
                                        }}
                                        required
                                    />

                                    <small>
                                        Enter a unique branch identification code.
                                    </small>

                                </div>


                                {/* Opening Date */}

                                <div className="branch-form-group">

                                    <label htmlFor="openingDate">
                                        Opening Date
                                        <span> *</span>
                                    </label>

                                    <input
                                        id="openingDate"
                                        name="openingDate"
                                        type="date"
                                        value={openingDate}
                                        onChange={function (event) {
                                            setOpeningDate(event.target.value);
                                        }}
                                        required
                                    />

                                </div>

                            </div>

                        </section>


                        {/* BRANCH ADDRESS */}

                        <section className="branch-section">

                            <div className="branch-section-heading">

                                <MapPin size={21} />

                                <div>

                                    <h2>Branch Address</h2>

                                    <p>
                                        Enter branch location and address.
                                    </p>

                                </div>

                            </div>


                            <div className="branch-form-grid">

                                {/* Complete Address */}

                                <div className="branch-form-group branch-full-width">

                                    <label htmlFor="address">
                                        Complete Address
                                        <span> *</span>
                                    </label>

                                    <textarea
                                        id="address"
                                        name="address"
                                        placeholder="Enter complete branch address"
                                        rows={3}
                                        value={address}
                                        onChange={function (event) {
                                            setAddress(event.target.value);
                                        }}
                                        required
                                    />

                                </div>


                                {/* City */}

                                <div className="branch-form-group">

                                    <label htmlFor="city">
                                        City <span>*</span>
                                    </label>

                                    <input
                                        id="city"
                                        name="city"
                                        type="text"
                                        placeholder="Enter city"
                                        value={city}
                                        onChange={function (event) {
                                            setCity(event.target.value);
                                        }}
                                        required
                                    />

                                </div>


                                {/* District */}

                                <div className="branch-form-group">

                                    <label htmlFor="district">
                                        District <span>*</span>
                                    </label>

                                    <input
                                        id="district"
                                        name="district"
                                        type="text"
                                        placeholder="Enter district"
                                        value={district}
                                        onChange={function (event) {
                                            setDistrict(event.target.value);
                                        }}
                                        required
                                    />

                                </div>


                                {/* State */}

                                <div className="branch-form-group">

                                    <label htmlFor="state">
                                        State <span>*</span>
                                    </label>

                                    <input
                                        id="state"
                                        name="state"
                                        type="text"
                                        placeholder="Enter state"
                                        value={state}
                                        onChange={function (event) {
                                            setState(event.target.value);
                                        }}
                                        required
                                    />

                                </div>


                                {/* Pin Code */}

                                <div className="branch-form-group">

                                    <label htmlFor="pinCode">
                                        PIN Code <span>*</span>
                                    </label>

                                    <input
                                        id="pinCode"
                                        name="pinCode"
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={6}
                                        placeholder="Enter 6 digit PIN code"
                                        value={pinCode}
                                        onChange={function (event) {
                                            setPinCode(event.target.value);
                                        }}
                                        required
                                    />

                                </div>

                            </div>

                        </section>


                        {/* CONTACT INFORMATION */}

                        <section className="branch-section">

                            <div className="branch-section-heading">

                                <Contact size={21} />

                                <div>

                                    <h2>Contact Information</h2>

                                    <p>
                                        Enter branch contact details.
                                    </p>

                                </div>

                            </div>


                            <div className="branch-form-grid">

                                {/* Phone Number */}

                                <div className="branch-form-group">

                                    <label htmlFor="phone">
                                        Phone Number
                                    </label>

                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        maxLength={10}
                                        placeholder="Enter phone number"
                                        value={phone}
                                        onChange={function (event) {
                                            setPhone(event.target.value);
                                        }}
                                    />

                                </div>


                                {/* Email Address */}

                                <div className="branch-form-group">

                                    <label htmlFor="email">
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter branch email"
                                        value={email}
                                        onChange={function (event) {
                                            setEmail(event.target.value);
                                        }}
                                    />

                                </div>

                            </div>

                        </section>


                        {/* BRANCH STATUS */}

                        <div className="branch-status-box">
                            <div className="branch-status-left">
                                <div className="branch-status-icon">
                                    <CircleCheck size={23} />
                                </div>

                                <div>

                                    <h3>Branch Status</h3>

                                    <p>
                                        Enable branch for banking operations.
                                    </p>

                                </div>

                            </div>


                            <div className="branch-status-right">
                                <span className={isActive ? "branch-active" : "branch-inactive"}>
                                    {isActive ? "Active" : "Inactive"}
                                </span>

                                <label className="branch-switch">

                                    <input
                                        type="checkbox"
                                        aria-label="Branch active status"
                                        checked={isActive}
                                        onChange={function (event) {
                                            setIsActive(event.target.checked);
                                        }}
                                    />

                                    <span className="branch-slider"></span>

                                </label>

                            </div>

                        </div>


                        {/* INFORMATION BOX */}

                        <div className="branch-info-box">

                            <Info size={19} />

                            <p>
                                Branch code must be unique. Fields marked
                                with an asterisk (*) are mandatory.
                            </p>

                        </div>


                        {/* FORM BUTTONS */}

                        <div className="branch-form-actions">

                            <button
                                type="button"
                                className="branch-reset-btn"
                                onClick={resetForm}
                                disabled={loading}
                            >

                                <RotateCcw size={17} />

                                Reset

                            </button>


                            <button
                                type="submit"
                                className="branch-submit-btn"
                                disabled={loading}
                            >

                                {loading ? (

                                    <>
                                        <span className="branch-spinner"></span>
                                        Creating Branch...
                                    </>

                                ) : (

                                    <>
                                        <Save size={18} />
                                        Create Branch
                                    </>

                                )}

                            </button>

                        </div>

                    </fieldset>

                </form>

            </div>

        </div>

    );

}
