import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    FileText,
    Users,
    Landmark,
    Search,
    RefreshCw,
    UserRound,
    CalendarDays,
    Info
} from "lucide-react";

import "../css/Role.css";
import "../css/Branchreport.css";


// =====================================
// DEFINE API RESPONSE TYPE
// =====================================

interface BranchAssignment {

    _id: string;

    branchId: {
        _id: string;
        branchName: string;
    } | null;

    employeeId: {
        _id: string;
        name: string;
    } | null;

    createdAt?: string;

    __v?: number;
}


export default function BranchAssignmentReport() {

    // =====================================
    // STATE MANAGEMENT
    // =====================================

    const [assignments, setAssignments] =
        useState<BranchAssignment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedBranch, setSelectedBranch] = useState("");
    const [refresh, setRefresh] = useState(0);


    // =====================================
    // FETCH BRANCH ASSIGNMENT REPORT
    // =====================================

    useEffect(function () {

        const controller = new AbortController();
        async function fetchAssignments() {
            setLoading(true);
            setError("");
            try {
                // STEP 1: Call backend API
                const response = await fetch(
                    "http://localhost:5000/api/branch-assign-empreport",
                    
                    {
                        method: "GET",
                        headers: {
                            Authorization: "Bearer MicroBanking@2026"
                        },
                        signal: controller.signal
                    }
                    
                );
                // STEP 2: Read API response
                const data = await response.json();
                // STEP 3: Validate API response

                if (!response.ok || data.success !== true || !Array.isArray(data.data))
                     {

                    throw new Error(
                        data.message || "Unable to fetch report"
                    );

                }


                // STEP 4: Store records in state

                if (!controller.signal.aborted) {

                    setAssignments(data.data);

                }

            } catch (error) {

                if (controller.signal.aborted) return;

                const message =
                    error instanceof Error
                        ? error.message
                        : "Unable to connect to server";

                setError(message);

                toast.error(message);

            } finally {

                if (!controller.signal.aborted) {

                    setLoading(false);

                }

            }

        }

        fetchAssignments();

        return function () {

            controller.abort();

        };

    }, [refresh]);


    // =====================================
    // GET UNIQUE BRANCHES
    // =====================================

    const branches = Array.from(

        new Set(

            assignments.map(function (assignment) {

                return assignment.branchId?.branchName;

            })

        )

    ).filter(function (branch): branch is string {

        return Boolean(branch);

    });


    // =====================================
    // GET UNIQUE EMPLOYEE COUNT
    // =====================================

    const totalEmployees = new Set(

        assignments
            .map(function (assignment) {

                return assignment.employeeId?._id;

            })
            .filter(Boolean)

    ).size;


    // =====================================
    // SEARCH AND FILTER RECORDS
    // =====================================

    const filteredAssignments = assignments.filter(
        function (assignment) {

            const employeeName =
                assignment.employeeId?.name ?? "";

            const branchName =
                assignment.branchId?.branchName ?? "";

            const searchValue = search.trim().toLowerCase();


            // Search employee or branch

            const matchesSearch =

                employeeName.toLowerCase().includes(searchValue) ||

                branchName.toLowerCase().includes(searchValue);


            // Filter branch

            const matchesBranch =
                selectedBranch === "" ||
                branchName === selectedBranch;

            return matchesSearch && matchesBranch;

        }
    );


    // =====================================
    // FORMAT ASSIGNMENT DATE
    // =====================================

    function formatDate(date?: string) {
        if (!date) return "—";
        const assignmentDate = new Date(date);
        if (Number.isNaN(assignmentDate.getTime())) {
            return "—";

        }
        return assignmentDate.toLocaleString("en-IN", {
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
        setSelectedBranch("");

    }


    // =====================================
    // UI START
    // =====================================

    return (
        <main className="rc-page bar-page">
            {/* PAGE HEADING */}
            <div className="rc-page-heading">
                <div>
                    <h1>Branch Assignment Report</h1>

                    <p>
                        View and manage employee branch assignments
                        for your banking workspace.
                    </p>

                </div>

                <button
                    type="button"
                    className="rc-reset-btn"
                    disabled={loading}
                    onClick={() => setRefresh(refresh + 1)}
                >

                    <RefreshCw
                        size={17}
                        className={loading ? "bar-spin" : ""}
                    />

                    {loading ? "Loading..." : "Refresh Report"}

                </button>

            </div>


            {/* =====================================
                SUMMARY CARDS
            ===================================== */}

            <div className="bar-summary-grid">

                {/* TOTAL ASSIGNMENTS */}

                <section className="bar-summary-card">

                    <div className="bar-summary-icon blue">

                        <FileText size={23} />

                    </div>

                    <div>

                        <p>Total Assignments</p>

                        <h2>{assignments.length}</h2>

                        <small>Employee branch mappings</small>

                    </div>

                </section>


                {/* TOTAL EMPLOYEES */}

                <section className="bar-summary-card">

                    <div className="bar-summary-icon green">

                        <Users size={23} />

                    </div>

                    <div>

                        <p>Assigned Employees</p>

                        <h2>{totalEmployees}</h2>

                        <small>Unique assigned employees</small>

                    </div>

                </section>


                {/* TOTAL BRANCHES */}

                <section className="bar-summary-card">

                    <div className="bar-summary-icon purple">

                        <Landmark size={23} />

                    </div>

                    <div>

                        <p>Total Branches</p>

                        <h2>{branches.length}</h2>

                        <small>Branches with assignments</small>

                    </div>

                </section>

            </div>


            {/* =====================================
                REPORT CARD
            ===================================== */}

            <section className="rc-form-card bar-report-card">

                {/* CARD HEADER */}

                <div className="rc-card-title">

                    <div className="rc-section-heading">

                        <span className="rc-section-heading-icon">

                            <FileText size={19} />

                        </span>

                        <div>

                            <h2>Assignment Information</h2>

                            <p>
                                Employee and branch mapping details
                            </p>

                        </div>

                    </div>

                    <span className="bar-record-count">

                        {filteredAssignments.length} Records

                    </span>

                </div>


                {/* =====================================
                    SEARCH AND FILTER SECTION
                ===================================== */}

                <div className="bar-filter-section">

                    {/* SEARCH INPUT */}

                    <div className="bar-search-box">

                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search employee or branch..."
                            value={search}
                            onChange={function (event) {

                                setSearch(event.target.value);

                            }}
                        />

                    </div>


                    {/* BRANCH DROPDOWN */}

                    <select
                        className="bar-select"
                        aria-label="Filter by branch"
                        value={selectedBranch}
                        onChange={function (event) {

                            setSelectedBranch(event.target.value);

                        }}
                    >

                        <option value="">All Branches</option>

                        {branches.map(function (branch) {

                            return (

                                <option
                                    key={branch}
                                    value={branch}
                                >

                                    {branch}

                                </option>

                            );

                        })}

                    </select>


                    {/* RESET BUTTON */}

                    <button
                        type="button"
                        className="rc-reset-btn"
                        onClick={resetFilters}
                    >

                        <RefreshCw size={15} />

                        Reset

                    </button>

                </div>


                {/* =====================================
                    REPORT TABLE
                ===================================== */}

                <div className="bar-table-wrapper">

                    <table className="bar-table">

                        <thead>

                            <tr>

                                <th>S.No.</th>

                                <th>Employee Name</th>

                                <th>Branch Name</th>

                                <th>Assignment Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {/* LOADING STATE */}

                            {loading ? (

                                <tr>

                                    <td colSpan={4}>

                                        <div className="bar-empty-state">

                                            <RefreshCw
                                                size={26}
                                                className="bar-spin"
                                            />

                                            <p>Loading assignment report...</p>

                                        </div>

                                    </td>

                                </tr>

                            ) : error ? (

                                /* ERROR STATE */

                                <tr>

                                    <td colSpan={4}>

                                        <div className="bar-empty-state">

                                            <Info size={26} />

                                            <p>{error}</p>

                                        </div>

                                    </td>

                                </tr>

                            ) : filteredAssignments.length === 0 ? (

                                /* EMPTY STATE */

                                <tr>

                                    <td colSpan={4}>

                                        <div className="bar-empty-state">

                                            <FileText size={30} />

                                            <h3>No Records Found</h3>

                                            <p>
                                                No branch assignments available.
                                            </p>

                                        </div>

                                    </td>

                                </tr>

                            ) : (

                                /* RENDER API DATA */

                                filteredAssignments.map(
                                    function (assignment, index) {

                                        return (

                                            <tr key={assignment._id}>

                                                {/* SERIAL NUMBER */}

                                                <td>

                                                    {index + 1}

                                                </td>


                                                {/* EMPLOYEE NAME */}

                                                <td>

                                                    <div className="bar-employee">

                                                        <span className="bar-avatar">

                                                            <UserRound size={18} />

                                                        </span>

                                                        <strong>

                                                            {assignment.employeeId?.name
                                                                ?? "Unknown Employee"}

                                                        </strong>

                                                    </div>

                                                </td>


                                                {/* BRANCH NAME */}

                                                <td>

                                                    <div className="bar-branch">

                                                        <Landmark size={16} />

                                                        {assignment.branchId?.branchName
                                                            ?? "Unknown Branch"}

                                                    </div>

                                                </td>


                                                {/* ASSIGNMENT DATE */}

                                                <td>

                                                    <div className="bar-date">

                                                        <CalendarDays size={16} />

                                                        {formatDate(
                                                            assignment.createdAt
                                                        )}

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

                {/* TABLE FOOTER */}

                <div className="bar-table-footer">

                    <span>

                        Showing {filteredAssignments.length} of{" "}
                        {assignments.length} assignments

                    </span>

                    <span>

                        Branch Assignment Report

                    </span>

                </div>

            </section>


            {/* INFORMATION STRIP */}

            <div className="rc-info-strip bar-info">

                <Info size={18} />

                <span>
                    This report displays employee and branch mapping
                    information. Records without an assignment date
                    are displayed with a dash.
                </span>

            </div>

        </main>

    );

}
