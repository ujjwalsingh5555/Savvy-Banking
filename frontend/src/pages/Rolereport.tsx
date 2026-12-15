import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    ShieldCheck,
    CheckCircle,
    XCircle,
    FileText,
    Search,
    RefreshCw,
    CalendarDays,
    Info
} from "lucide-react";

// EXISTING CSS FILES

import "./Role.css";
import "./Empbranchmapp.css";


// =====================================
// ROLE INTERFACE
// =====================================

interface Role {
    _id: string;
    name: string;
    description?: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}


export default function RoleReport() {

    // =====================================
    // STATE MANAGEMENT
    // =====================================

    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [refresh, setRefresh] = useState(0);


    // =====================================
    // FETCH ROLE REPORT
    // =====================================

    useEffect(function () {

        const controller = new AbortController();

        async function fetchRoles() {

            setLoading(true);
            setError("");

            try {

                // STEP 1: Call backend API

                const response = await fetch(
                    "http://localhost:5000/api/get-role",
                    {
                        method: "GET",
                        signal: controller.signal
                    }
                );


                // STEP 2: Read API response

                const data = await response.json();


                // STEP 3: Validate API response

                if (
                    !response.ok ||
                    data.success === false ||
                    !Array.isArray(data.data)
                ) {

                    throw new Error(
                        data.message || "Unable to fetch role report"
                    );

                }


                // STEP 4: Store records in state

                if (!controller.signal.aborted) {

                    setRoles(data.data);

                }

            } catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                const message =
                    error instanceof Error
                        ? error.message
                        : "Unable to fetch role report";

                setError(message);
                toast.error(message);

            } finally {

                if (!controller.signal.aborted) {

                    setLoading(false);

                }

            }

        }

        fetchRoles();


        // CLEANUP FUNCTION

        return function () {

            controller.abort();

        };

    }, [refresh]);


    // =====================================
    // TOTAL ROLES
    // =====================================

    const totalRoles = roles.length;


    // =====================================
    // ACTIVE ROLES COUNT
    // =====================================

    const activeRoles = roles.filter(function (role) {

        return role.isActive === true;

    }).length;


    // =====================================
    // INACTIVE ROLES COUNT
    // =====================================

    const inactiveRoles = roles.filter(function (role) {

        return role.isActive === false;

    }).length;


    // =====================================
    // SEARCH AND STATUS FILTER
    // =====================================

    const filteredRoles = roles.filter(function (role) {

        const searchValue = search.trim().toLowerCase();

        const matchesSearch =
            role.name.toLowerCase().includes(searchValue) ||
            (role.description || "")
                .toLowerCase()
                .includes(searchValue);


        const matchesStatus =
            selectedStatus === "" ||
            (
                selectedStatus === "active" &&
                role.isActive === true
            ) ||
            (
                selectedStatus === "inactive" &&
                role.isActive === false
            );


        return matchesSearch && matchesStatus;

    });


    // =====================================
    // FORMAT DATE
    // =====================================

    function formatDate(date?: string) {

        if (!date) {
            return "—";
        }

        const roleDate = new Date(date);

        if (Number.isNaN(roleDate.getTime())) {
            return "—";
        }

        return roleDate.toLocaleString("en-IN", {

            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"

        });

    }


    // =====================================
    // RESET FILTERS
    // =====================================

    function resetFilters() {

        setSearch("");
        setSelectedStatus("");

    }


    // =====================================
    // FRONTEND UI START
    // =====================================

    return (

        <main className="rc-page ba-page">

            {/* PAGE HEADING */}

            <div
                className="rc-page-heading"
                style={{
                    justifyContent: "space-between",
                    flexWrap: "wrap"
                }}
            >

                <div>

                    <h1>Role Master Report</h1>

                    <p>
                        View and manage system roles
                        for your banking workspace.
                    </p>

                </div>

                <button
                    type="button"
                    className="rc-reset-btn"
                    disabled={loading}
                    onClick={() => {

                        setRefresh(previous => previous + 1);

                    }}
                >

                    <RefreshCw size={17} />

                    {loading ? "Loading..." : "Refresh Report"}

                </button>

            </div>


            {/* =====================================
                SUMMARY CARDS
            ===================================== */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                    gap: "18px",
                    marginBottom: "24px"
                }}
            >

                {/* TOTAL ROLES CARD */}

                <section className="rc-status-card">

                    <div className="rc-preview-body">

                        <div className="rc-preview-icon">

                            <ShieldCheck size={25} />

                        </div>

                        <div className="rc-preview-details">

                            <p>Total Roles</p>

                            <h1 style={{ fontSize: "28px" }}>

                                {totalRoles}

                            </h1>

                            <p>All registered roles</p>

                        </div>

                    </div>

                </section>


                {/* ACTIVE ROLES CARD */}

                <section className="rc-status-card">

                    <div className="rc-preview-body">

                        <div className="rc-preview-icon">

                            <CheckCircle size={25} />

                        </div>

                        <div className="rc-preview-details">

                            <p>Active Roles</p>

                            <h1
                                style={{
                                    fontSize: "28px",
                                    color: "#118568"
                                }}
                            >

                                {activeRoles}

                            </h1>

                            <p>Currently active roles</p>

                        </div>

                    </div>

                </section>


                {/* INACTIVE ROLES CARD */}

                <section className="rc-status-card">

                    <div className="rc-preview-body">

                        <div
                            className="rc-preview-icon"
                            style={{
                                background: "#fbe5e5",
                                color: "#c45050"
                            }}
                        >

                            <XCircle size={25} />

                        </div>

                        <div className="rc-preview-details">

                            <p>Inactive Roles</p>

                            <h1
                                style={{
                                    fontSize: "28px",
                                    color: "#c45050"
                                }}
                            >

                                {inactiveRoles}

                            </h1>

                            <p>Currently inactive roles</p>

                        </div>

                    </div>

                </section>

            </div>


            {/* =====================================
                MAIN REPORT CARD
            ===================================== */}

            <section className="ba-card">

                {/* CARD HEADER */}

                <div className="ba-header">

                    <div className="ba-header-icon">

                        <FileText size={24} />

                    </div>

                    <div>

                        <h2>Role Information</h2>

                        <p>
                            View registered roles and their status
                        </p>

                    </div>

                </div>


                {/* =====================================
                    SEARCH AND FILTER
                ===================================== */}

                <div className="ba-body">

                    {/* SEARCH ROLE */}

                    <div className="rc-field">

                        <label htmlFor="searchRole">

                            Search Role

                        </label>

                        <div style={{ position: "relative" }}>

                            <Search
                                size={17}
                                style={{
                                    position: "absolute",
                                    left: "12px",
                                    top: "14px",
                                    color: "#788981",
                                    pointerEvents: "none"
                                }}
                            />

                            <input
                                id="searchRole"
                                type="text"
                                placeholder="Search role or description..."
                                value={search}
                                style={{
                                    paddingLeft: "38px"
                                }}
                                onChange={function (event) {

                                    setSearch(event.target.value);

                                }}
                            />

                        </div>

                    </div>


                    {/* STATUS FILTER */}

                    <div className="ba-field">

                        <label htmlFor="roleStatus">

                            Filter By Status

                        </label>

                        <select
                            id="roleStatus"
                            value={selectedStatus}
                            onChange={function (event) {

                                setSelectedStatus(event.target.value);

                            }}
                        >

                            <option value="">

                                All Status

                            </option>

                            <option value="active">

                                Active

                            </option>

                            <option value="inactive">

                                Inactive

                            </option>

                        </select>

                    </div>

                </div>


                {/* RESET FILTER BUTTON */}

                <div
                    style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        marginTop: "15px",
                        marginBottom: "20px"
                    }}
                >

                    <button
                        type="button"
                        className="ba-reset-btn"
                        onClick={resetFilters}
                    >

                        <RefreshCw size={15} />

                        Reset Filters

                    </button>

                </div>


                {/* =====================================
                    LOADING STATE
                ===================================== */}

                {loading && (

                    <div className="ba-loading">

                        Loading role report...

                    </div>

                )}


                {/* =====================================
                    ERROR STATE
                ===================================== */}

                {!loading && error && (

                    <div className="ba-error">

                        {error}

                    </div>

                )}


                {/* =====================================
                    ROLE REPORT TABLE
                ===================================== */}

                {!loading && !error && (

                    <div
                        style={{
                            width: "100%",
                            overflowX: "auto",
                            border: "1px solid #e1e7e4",
                            borderRadius: "8px"
                        }}
                    >

                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                textAlign: "left",
                                fontSize: "13px",
                                whiteSpace: "nowrap"
                            }}
                        >

                            {/* TABLE HEADER */}

                            <thead
                                style={{
                                    background: "#edf6f0",
                                    color: "#203d37"
                                }}
                            >

                                <tr>

                                    {[
                                        "S.No.",
                                        "Role Name",
                                        "Description",
                                        "Status",
                                        "Created At",
                                    
                                    ].map(function (heading) {

                                        return (

                                            <th
                                                key={heading}
                                                style={{
                                                    padding: "15px",
                                                    fontWeight: 600,
                                                    borderBottom:
                                                        "1px solid #e1e7e4"
                                                }}
                                            >

                                                {heading}

                                            </th>

                                        );

                                    })}

                                </tr>

                            </thead>


                            {/* TABLE BODY */}

                            <tbody>

                                {filteredRoles.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan={6}
                                            style={{
                                                padding: "40px",
                                                textAlign: "center",
                                                color: "#788981"
                                            }}
                                        >

                                            <FileText size={28} />

                                            <p>No Role Records Found</p>

                                        </td>

                                    </tr>

                                ) : (

                                    filteredRoles.map(
                                        function (role, index) {

                                            return (

                                                <tr
                                                    key={role._id}
                                                    style={{
                                                        background:
                                                            index % 2 === 0
                                                                ? "#ffffff"
                                                                : "#f8faf9",

                                                        borderBottom:
                                                            "1px solid #e1e7e4"
                                                    }}
                                                >

                                                    {/* SERIAL NUMBER */}

                                                    <td style={{ padding: "15px" }}>

                                                        {index + 1}

                                                    </td>


                                                    {/* ROLE NAME */}

                                                    <td style={{ padding: "15px" }}>

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: "8px"
                                                            }}
                                                        >

                                                            <ShieldCheck
                                                                size={17}
                                                                color="#118568"
                                                            />

                                                            <strong>

                                                                {role.name}

                                                            </strong>

                                                        </div>

                                                    </td>


                                                    {/* DESCRIPTION */}

                                                    <td
                                                        style={{
                                                            padding: "15px",
                                                            whiteSpace: "normal",
                                                            minWidth: "120px"
                                                        }}
                                                    >

                                                        {role.description || "—"}

                                                    </td>


                                                    {/* ROLE STATUS */}

                                                    <td style={{ padding: "15px" }}>

                                                        <span
                                                            className={
                                                                role.isActive
                                                                    ? "rc-preview-badge active"
                                                                    : "rc-preview-badge inactive"
                                                            }
                                                            style={{
                                                                marginTop: 0
                                                            }}
                                                        >

                                                            {role.isActive
                                                                ? "Active"
                                                                : "Inactive"
                                                            }

                                                        </span>

                                                    </td>


                                                    {/* CREATED DATE */}

                                                    <td style={{ padding: "15px" }}>

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: "8px"
                                                            }}
                                                        >

                                                            <CalendarDays
                                                                size={15}
                                                                color="#788981"
                                                            />

                                                            {formatDate(role.createdAt)}

                                                        </div>

                                                    </td>


                                                    

                                                </tr>

                                            );

                                        }
                                    )

                                )}

                            </tbody>

                        </table>

                    </div>

                )}


                {/* =====================================
                    TABLE FOOTER
                ===================================== */}

                {!loading && !error && (

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "10px",
                            paddingTop: "18px",
                            fontSize: "12px",
                            color: "#788981"
                        }}
                    >

                        <span>

                            Showing {filteredRoles.length} of{" "}
                            {totalRoles} roles

                        </span>

                        <span>

                            Role Master Report

                        </span>

                    </div>

                )}

            </section>


            {/* INFORMATION STRIP */}

            <div className="rc-info-strip">

                <Info size={18} />

                <span>

                    This report displays all registered system roles,
                    including their active and inactive status.

                </span>

            </div>

        </main>

    );

}