import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import "../css/Customer.css";
interface Branch {
  _id: string;
  branchName: string;
  branchCode: string;
  isActive: boolean;
}
interface User {
  _id: string;
  name: string;
}
const API_URL = "http://localhost:5000";
const TOKEN = "MicroBanking@2026";
export default function CustomerCreate() {
  // Customer state
  const [customerCode, setCustomerCode] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [spouseName, setSpouseName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [alternateMobileNumber, setAlternateMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [occupation, setOccupation] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [branchId, setBranchId] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [isActive, setIsActive] = useState(true);
  // Master data state
  const [branches, setBranches] = useState<Branch[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [masterLoading, setMasterLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  // Fetch master data
  useEffect(function () {
    const controller = new AbortController();
    async function fetchMasterData() {
      try {
        // Fetch branches
        const branchResponse = await fetch(
          `${API_URL}/api/List-branch`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${TOKEN}`,
            },
            signal: controller.signal
          }
        );
        const branchData = await branchResponse.json();
        if (
          !branchResponse.ok ||
          !Array.isArray(branchData.data)
        ) {
          throw new Error("Unable to fetch branches");
        }
        // Filter active branches
        const activeBranches = branchData.data.filter(
          function (branch: Branch) {
            return branch.isActive === true;
          }
        );
        setBranches(activeBranches);
        // Fetch users
        const userResponse = await fetch(
          `${API_URL}/api/auth/Get-User`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${TOKEN}`,
            },
            signal: controller.signal
          }
        );
        const userData = await userResponse.json();
        if (
          !userResponse.ok ||
          !Array.isArray(userData.data)
        ) {
          throw new Error("Unable to fetch users");
        }
        setUsers(userData.data);
      } catch (error) {

        if (controller.signal.aborted) {
          return;
        }
        console.error("Master Data Error:", error);
        toast.error("Unable to fetch master data");
      } finally 
      {
        if (!controller.signal.aborted) {
          setMasterLoading(false);
        }
      }
    }
    fetchMasterData();
    return function () {
      controller.abort();
    };

  }, []);

  // Reset form
  function resetForm() {
    setCustomerCode("");
    setCustomerName("");
    setFatherName("");
    setMotherName("");
    setSpouseName("");
    setDateOfBirth("");
    setGender("");
    setMaritalStatus("");
    setMobileNumber("");
    setAlternateMobileNumber("");
    setEmail("");
    setAddress("");
    setCity("");
    setDistrict("");
    setState("");
    setPinCode("");
    setOccupation("");
    setMonthlyIncome("");
    setBranchId("");
    setCreatedBy("");
    setIsActive(true);
  }

  // Create customer
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Validate customer code
    if (!customerCode.trim()) {
      toast.error("Customer code is required");
      return;
    }
    // Validate customer name
    if (!customerName.trim()) {
      toast.error("Customer name is required");
      return;
    }
    // Validate date of birth
    if (!dateOfBirth) {
      toast.error("Date of birth is required");
      return;
    }
    // Validate gender
    if (!gender) {
      toast.error("Please select gender");
      return;
    }
    // Validate mobile number
    if (!/^[6-9][0-9]{9}$/.test(mobileNumber)) {
      toast.error("Invalid mobile number");
      return;
    }
    // Validate alternate mobile number
    if (
      alternateMobileNumber !== "" &&
      !/^[6-9][0-9]{9}$/.test(alternateMobileNumber)
    ) {
      toast.error("Invalid alternate mobile number");
      return;
    }

    // Validate city
    if (!city.trim()) {
      toast.error("City is required");
      return;
    }
    // Validate district
    if (!district.trim()) {
      toast.error("District is required");
      return;
    }
    // Validate state
    if (!state.trim()) {
      toast.error("State is required");
      return;
    }
    // Validate pin code
    if (!/^[0-9]{6}$/.test(pinCode)) {
      toast.error("Invalid pin code");
      return;
    }
    // Validate monthly income
    if (
      monthlyIncome !== "" &&
      (
        !Number.isFinite(Number(monthlyIncome)) ||
        Number(monthlyIncome) < 0
      )
    ) {
      toast.error("Invalid monthly income");
      return;
    }

    // Validate branch
    if (!branchId) {
      toast.error("Please select branch");
      return;
    }

    // Validate user
    if (!createdBy) {
      toast.error("Please select user");
      return;
    }
    // Request Payload Prepare customer data
    const customerData = {
      customerCode: customerCode.trim().toUpperCase(),
      customerName: customerName.trim(),
      fatherName: fatherName || undefined,
      motherName: motherName || undefined,
      spouseName: spouseName || undefined,
      dateOfBirth: dateOfBirth,
      gender: gender,
      maritalStatus: maritalStatus || undefined,
      mobileNumber: mobileNumber,
      alternateMobileNumber: alternateMobileNumber || undefined,
      email: email || undefined,
      address: address || undefined,
      city: city,
      district: district,
      state: state,
      pinCode: pinCode,
      occupation: occupation || undefined,
      monthlyIncome: monthlyIncome !== ""
        ? Number(monthlyIncome)
        : undefined,
      branchId: branchId,
      createdBy: createdBy,
      isActive: isActive
    };
    try {
      setLoading(true);
      // Send customer data to backend
      const response = await fetch(
        `${API_URL}/api/create-customer`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
          body: JSON.stringify(customerData)
        }
      );

      const data = await response.json();
      // Validate response
      if (!response.ok || data.success !== true) {
        toast.error(
          data.message || "Unable to create customer"
        );
        return;
      }
      // Display success message
      toast.success(data.message);
      resetForm();
    } catch (error) 
    {
      console.error("Customer Create Error:", error);
      toast.error("Unable to create customer");

    } 
    finally {
      setLoading(false);

    }

  }
  return (

    <div className="cc-page">
      <header className="cc-page-heading">
        <h1>Create Customer</h1>
        <span className="cc-required-note"><span>*</span> Required fields</span>
      </header>
      <form className="cc-form" onSubmit={handleSubmit}>
        {/* Personal Details */}
        <section className="cc-card">
          <div className="cc-card-heading">
            <h2>Personal Details</h2>
          </div>
          <div className="cc-grid">
            <div className="cc-field">
              <label htmlFor="customerCode">Customer Code <span className="cc-required">*</span></label>
              <input
                id="customerCode"
                name="customerCode"
                type="text"
                placeholder="Enter customer code"
                value={customerCode}
                disabled={loading}
                required
                onChange={function (event) {
                  setCustomerCode(event.target.value);
                }}
              />
            </div>

            <div className="cc-field cc-field--wide">
              <label htmlFor="customerName">Customer Name <span className="cc-required">*</span></label>
              <input
                id="customerName"
                name="customerName"
                type="text"
                placeholder="Enter full customer name"
                value={customerName}
                disabled={loading}
                required
                onChange={function (event) {
                  setCustomerName(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="fatherName">Father Name</label>
              <input
                id="fatherName"
                name="fatherName"
                type="text"
                placeholder="Enter father name"
                value={fatherName}
                disabled={loading}
                onChange={function (event) {
                  setFatherName(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="motherName">Mother Name</label>
              <input
                id="motherName"
                name="motherName"
                type="text"
                placeholder="Enter mother name"
                value={motherName}
                disabled={loading}
                onChange={function (event) {
                  setMotherName(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="spouseName">Spouse Name</label>
              <input
                id="spouseName"
                name="spouseName"
                type="text"
                placeholder="Enter spouse name"
                value={spouseName}
                disabled={loading}
                onChange={function (event) {
                  setSpouseName(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="dateOfBirth">Date of Birth <span className="cc-required">*</span></label>
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={dateOfBirth}
                disabled={loading}
                required
                onChange={function (event) {
                  setDateOfBirth(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="gender">Gender <span className="cc-required">*</span></label>
              <select
                id="gender"
                name="gender"
                value={gender}
                disabled={loading}
                required
                onChange={function (event) {
                  setGender(event.target.value);
                }}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="cc-field">
              <label htmlFor="maritalStatus">Marital Status</label>
              <select
                id="maritalStatus"
                name="maritalStatus"
                value={maritalStatus}
                disabled={loading}
                onChange={function (event) {
                  setMaritalStatus(event.target.value);
                }}
              >
                <option value="">Select marital status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
            </div>

          </div>
        </section>

        {/* Contact & Address Details */}

        <section className="cc-card">
          <div className="cc-card-heading">
            <h2>Contact &amp; Address Details</h2>
          </div>

          <div className="cc-grid">

            <div className="cc-field">
              <label htmlFor="mobileNumber">Mobile Number <span className="cc-required">*</span></label>
              <input
                id="mobileNumber"
                name="mobileNumber"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobileNumber}
                maxLength={10}
                inputMode="numeric"
                disabled={loading}
                required
                onChange={function (event) {
                  setMobileNumber(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="alternateMobileNumber">Alternate Mobile Number</label>
              <input
                id="alternateMobileNumber"
                name="alternateMobileNumber"
                type="tel"
                placeholder="Enter alternate mobile number"
                value={alternateMobileNumber}
                maxLength={10}
                inputMode="numeric"
                disabled={loading}
                onChange={function (event) {
                  setAlternateMobileNumber(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={email}
                disabled={loading}
                onChange={function (event) {
                  setEmail(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="city">City <span className="cc-required">*</span></label>
              <input
                id="city"
                name="city"
                type="text"
                placeholder="Enter city"
                value={city}
                disabled={loading}
                required
                onChange={function (event) {
                  setCity(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="district">District <span className="cc-required">*</span></label>
              <input
                id="district"
                name="district"
                type="text"
                placeholder="Enter district"
                value={district}
                disabled={loading}
                required
                onChange={function (event) {
                  setDistrict(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="state">State <span className="cc-required">*</span></label>
              <input
                id="state"
                name="state"
                type="text"
                placeholder="Enter state"
                value={state}
                disabled={loading}
                required
                onChange={function (event) {
                  setState(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="pinCode">Pin Code <span className="cc-required">*</span></label>
              <input
                id="pinCode"
                name="pinCode"
                type="text"
                placeholder="Enter 6-digit pin code"
                value={pinCode}
                maxLength={6}
                inputMode="numeric"
                disabled={loading}
                required
                onChange={function (event) {
                  setPinCode(event.target.value);
                }}
              />
            </div>

            <div className="cc-field cc-field--wide">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter complete residential address"
                value={address}
                rows={3}
                disabled={loading}
                onChange={function (event) {
                  setAddress(event.target.value);
                }}
              />
            </div>

          </div>
        </section>

        {/* Employment Details */}

        <section className="cc-card">
          <div className="cc-card-heading">
            <h2>Employment Details</h2>
          </div>

          <div className="cc-grid cc-grid--two">

            <div className="cc-field">
              <label htmlFor="occupation">Occupation</label>
              <input
                id="occupation"
                name="occupation"
                type="text"
                placeholder="Enter occupation"
                value={occupation}
                disabled={loading}
                onChange={function (event) {
                  setOccupation(event.target.value);
                }}
              />
            </div>

            <div className="cc-field">
              <label htmlFor="monthlyIncome">Monthly Income (₹)</label>
              <input
                id="monthlyIncome"
                name="monthlyIncome"
                type="number"
                placeholder="Enter monthly income"
                value={monthlyIncome}
                min={0}
                step="0.01"
                disabled={loading}
                onChange={function (event) {
                  setMonthlyIncome(event.target.value);
                }}
              />
            </div>

          </div>
        </section>

        {/* Branch & Account Details */}

        <section className="cc-card">
          <div className="cc-card-heading">
            <h2>Branch &amp; Account Details</h2>
          </div>

          <div className="cc-grid">

            <div className="cc-field">
              <label htmlFor="branchId">Branch <span className="cc-required">*</span></label>
              <select
                id="branchId"
                name="branchId"
                value={branchId}
                disabled={masterLoading || loading}
                required
                onChange={function (event) {
                  setBranchId(event.target.value);
                }}
              >
                <option value="">{masterLoading ? "Loading branches..." : "Select branch"}</option>

                {branches.map(function (branch) {
                  return (
                    <option key={branch._id} value={branch._id}>
                      {branch.branchName} - {branch.branchCode}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="cc-field">
              <label htmlFor="createdBy">Created By <span className="cc-required">*</span></label>
              <select
                id="createdBy"
                name="createdBy"
                value={createdBy}
                disabled={masterLoading || loading}
                required
                onChange={function (event) {
                  setCreatedBy(event.target.value);
                }}
              >
                <option value="">{masterLoading ? "Loading users..." : "Select user"}</option>

                {users.map(function (user) {
                  return (
                    <option key={user._id} value={user._id}>
                      {user.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="cc-field">
              <label htmlFor="isActive">Active Status</label>
              <select
                id="isActive"
                name="isActive"
                value={String(isActive)}
                disabled={loading}
                onChange={function (event) {
                  setIsActive(event.target.value === "true");
                }}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>

          </div>
        </section>

        <footer className="cc-actions">
          <button
            type="button"
            className="cc-reset-btn"
            onClick={resetForm}
            disabled={loading}
          >
            Reset
          </button>

          <button
            type="submit"
            className="cc-submit-btn"
            disabled={loading || masterLoading}
          >
            {loading ? "Creating Customer..." : "Create Customer"}
          </button>
        </footer>

      </form>

    </div>

  );

}
