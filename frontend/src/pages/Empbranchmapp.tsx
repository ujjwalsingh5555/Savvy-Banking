
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Building2, UserRound, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import "./Empbranchmapp.css";
const API_URL = "http://localhost:5000";

// =====================================
// BRANCH TYPE
// =====================================
interface Branch {
    _id: string;
    branchName: string;
    branchCode: string;
    isActive: boolean;
}

// =====================================
// ROLE TYPE
// =====================================

interface Role {
    _id: string;
    name: string;
}

// =====================================
// EMPLOYEE TYPE
// =====================================
interface Employee {
    _id: string;
    name: string;
    email: string;
    roleId: Role | string;
    roleName?: string;
}

// =====================================
// BRANCH ASSIGNMENT COMPONENT
// =====================================

export default function BranchAssignment() {

    // =====================================
    // BRANCH STATE MANAGEMENT
    // =====================================

    const [branches, setBranches] = useState<Branch[]>([]);
    const [branchId, setBranchId] = useState("");
    const [branchesLoading, setBranchesLoading] = useState(true);
    const [branchesError, setBranchesError] = useState(false);

    // =====================================
    // EMPLOYEE STATE MANAGEMENT
    // =====================================

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [employeeId, setEmployeeId] = useState("");
    const [employeesLoading, setEmployeesLoading] = useState(true);
    const [employeesError, setEmployeesError] = useState(false);

    // =====================================
    // FORM LOADING STATE
    // =====================================

    const [loading, setLoading] = useState(false);

    // =====================================
    // FETCH BRANCH API START
    // =====================================

    useEffect(function () {

        const controller = new AbortController();

        async function fetchBranches() {

            try {

                setBranchesLoading(true);
                setBranchesError(false);

                const response = await fetch(
                    `${API_URL}/api/List-branch`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: "Bearer MicroBanking@2026"
                        },
                        signal: controller.signal
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to fetch branches");
                }

                if (!Array.isArray(data.data)) {
                    throw new Error("Invalid branch data");
                }

                // Create empty branch array

                const activeBranches: Branch[] = [];

                // Store only active branches

                for (let i = 0; i < data.data.length; i++) {

                    if (data.data[i].isActive === true) {

                        activeBranches.push(data.data[i]);

                    }

                }

                setBranches(activeBranches);

            }
            catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                console.error("Branch Fetch Error:", error);

                setBranchesError(true);

                toast.error("Unable to load branches");

            }
            finally {

                if (!controller.signal.aborted) {

                    setBranchesLoading(false);

                }

            }

        }

        fetchBranches();
        return function () {
            controller.abort();

        };

    }, []);

    // =====================================
    // FETCH BRANCH API END
    // =====================================


    // =====================================
    // FETCH EMPLOYEE API START
    // =====================================

    useEffect(function () {

        const controller = new AbortController();

        async function fetchEmployees() {

            try {

                setEmployeesLoading(true);
                setEmployeesError(false);

                const response = await fetch(
                    `${API_URL}/api/auth/Get-User`,
                    {
                        method: "GET",
                        signal: controller.signal
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to fetch employees");
                }

                if (!Array.isArray(data.data)) {
                    throw new Error("Invalid employee data");
                }

                setEmployees(data.data);

            }
            catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                console.error("Employee Fetch Error:", error);

                setEmployeesError(true);

                toast.error("Unable to load employees");

            }
            finally {

                if (!controller.signal.aborted) {

                    setEmployeesLoading(false);

                }

            }

        }

        fetchEmployees();

        return function () {

            controller.abort();

        };

    }, []);

    // =====================================
    // FETCH EMPLOYEE API END
    // =====================================


    // =====================================
    // GET EMPLOYEE ROLE NAME
    // =====================================

    function getRoleName(employee: Employee) {

        if (
            typeof employee.roleId === "object" &&
            employee.roleId !== null
        ) {

            return employee.roleId.name;

        }

        if (employee.roleName) {

            return employee.roleName;

        }

        return "Role not available";

    }


    // =====================================
    // GET SELECTED EMPLOYEE
    // =====================================

    let selectedEmployee: Employee | undefined;

    for (let i = 0; i < employees.length; i++) {
        if (employees[i]._id === employeeId) {
            selectedEmployee = employees[i];
            break;

        }

    }


    // =====================================
    // GET SELECTED BRANCH
    // =====================================

    let selectedBranch: Branch | undefined;

    for (let i = 0; i < branches.length; i++) {

        if (branches[i]._id === branchId) {

            selectedBranch = branches[i];

            break;

        }

    }


    // =====================================
    // COMBINED LOADING AND ERROR
    // =====================================

    const dataLoading = branchesLoading || employeesLoading;
    const dataError = branchesError || employeesError;


    // =====================================
    // RESET FORM
    // =====================================

    function handleReset() {

        setBranchId("");
        setEmployeeId("");

    }


    // =====================================
    // CREATE BRANCH ASSIGNMENT START
    // =====================================

    async function handleCreateAssignment(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        // STEP 1: Validate branch

        if (!branchId) {

            toast.error("Please select a branch");

            return;

        }

        // STEP 2: Validate employee

        if (!employeeId) {

            toast.error("Please select an employee");

            return;

        }

        // STEP 3: Create assignment object

        const assignmentData = {

            branchId: branchId,

            employeeId: employeeId

        };

        try {

            setLoading(true);

            // STEP 4: Send data to backend

            const response = await fetch(
                `${API_URL}/api/branch-asign-to-employee`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer MicroBanking@2026"
                    },
                    body: JSON.stringify(assignmentData)
                }
            );

            // STEP 5: Receive backend response

            const data = await response.json();

            // STEP 6: Check error response

            if (!response.ok || data.success === false) {

                toast.error(
                    data.message || "Unable to assign employee"
                );

                return;

            }

            // STEP 7: Show success message

            toast.success(data.message);

            // STEP 8: Reset form

            setBranchId("");
            setEmployeeId("");

        }
        catch (error) {
            console.error("Branch Assignment Error:", error);
            toast.error("Unable to assign employee to branch");
        }
        finally {
            setLoading(false);
        }
    }

    // =====================================
    // CREATE BRANCH ASSIGNMENT END
    // =====================================


    // =====================================
    // FRONTEND UI START
    // =====================================

    return (

        <div className="ba-page">

            <div className="ba-card">

                {/* CARD HEADER */}

                <div className="ba-header">

                    <div className="ba-header-icon">
                        <Building2 size={26} />
                    </div>

                    <div>

                        <h2>Branch Assignment</h2>

                        <p>
                            Assign employees to their respective branches
                        </p>

                    </div>

                </div>


                {/* LOADING MESSAGE */}

                {dataLoading && (

                    <div className="ba-loading">
                        Loading branches and employees...
                    </div>

                )}


                {/* ERROR MESSAGE */}

                {dataError && (

                    <div className="ba-error">
                        Unable to load required data.
                    </div>

                )}


                {/* FORM START */}

                <form onSubmit={handleCreateAssignment}>

                    <div className="ba-body">

                        {/* BRANCH DROPDOWN */}

                        <div className="ba-field">

                            <label htmlFor="branchId">

                                Select Branch
                                <span> *</span>

                            </label>

                            <select
                                id="branchId"
                                name="branchId"
                                value={branchId}
                                disabled={dataLoading || dataError || loading}
                                onChange={function (event) {

                                    setBranchId(event.target.value);

                                }}
                            >

                                <option value="">
                                    Select Branch
                                </option>

                                {branches.map(function (branch) {

                                    return (

                                        <option
                                            key={branch._id}
                                            value={branch._id}
                                        >

                                            {branch.branchName}
                                            {" - "}
                                            {branch.branchCode}

                                        </option>

                                    );

                                })}

                            </select>

                        </div>


                        {/* EMPLOYEE DROPDOWN */}

                        <div className="ba-field">

                            <label htmlFor="employeeId">

                                Select Employee
                                <span> *</span>

                            </label>

                            <select
                                id="employeeId"
                                name="employeeId"
                                value={employeeId}
                                disabled={dataLoading || dataError || loading}
                                onChange={function (event) {

                                    setEmployeeId(event.target.value);

                                }}
                            >

                                <option value="">
                                    Select Employee
                                </option>

                                {employees.map(function (employee) {

                                    return (

                                        <option
                                            key={employee._id}
                                            value={employee._id}
                                        >

                                            {employee.name}
                                            {" - "}
                                            {getRoleName(employee)}

                                        </option>

                                    );

                                })}

                            </select>

                        </div>


                        {/* SELECTED EMPLOYEE DETAILS */}

                        {selectedEmployee && (

                            <div className="ba-employee-details">

                                <div className="ba-user-icon">

                                    <UserRound size={25} />

                                </div>

                                <div>

                                    <h4>
                                        {selectedEmployee.name}
                                    </h4>

                                    <p>
                                        {selectedEmployee.email}
                                    </p>

                                    <span className="ba-role">

                                        {getRoleName(selectedEmployee)}

                                    </span>

                                </div>

                            </div>

                        )}


                        {/* SELECTED BRANCH DETAILS */}

                        {selectedBranch && (

                            <div className="ba-branch-details">

                                <Building2 size={22} />

                                <div>

                                    <h4>
                                        {selectedBranch.branchName}
                                    </h4>

                                    <p>
                                        Branch Code: {selectedBranch.branchCode}
                                    </p>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* FORM FOOTER */}

                    <div className="ba-footer">

                        <button
                            type="button"
                            className="ba-reset-btn"
                            disabled={loading}
                            onClick={handleReset}
                        >

                            Reset

                        </button>

                        <button
                            type="submit"
                            className="ba-submit-btn"
                            disabled={
                                loading ||
                                dataLoading ||
                                dataError ||
                                !branchId ||
                                !employeeId
                            }
                        >

                            <UserPlus size={18} />

                            {loading
                                ? "Assigning..."
                                : "Assign Employee"
                            }

                        </button>

                    </div>

                </form>

                {/* FORM END */}

            </div>

        </div>

    );

}
