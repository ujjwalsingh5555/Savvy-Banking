import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";

import {ShieldCheck,Save,RotateCcw,Check,Info,Sparkles,CircleCheck} from "lucide-react";
import "./rolepermission.css";

const API_URL = "http://localhost:5000";

// =====================================
// INTERFACES
// =====================================

interface Role {
    _id: string;
    name: string;
    isActive: boolean;
}


interface Permission {
    _id: string;
    name: string;
    code: string;
    module: string;
    description: string;
    isActive: boolean;
}


export default function RolePermissionCreate() {
    // =====================================
    // ROLE STATE MANAGEMENT
    // =====================================
    const [roles, setRoles] = useState<Role[]>([]);
    const [roleId, setRoleId] = useState("");
    const [rolesLoading, setRolesLoading] = useState(true);
    const [rolesError, setRolesError] = useState(false);
    // =====================================
    // PERMISSION STATE MANAGEMENT
    // =====================================
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
    const [permissionsLoading, setPermissionsLoading] = useState(true);
    const [permissionsError, setPermissionsError] = useState(false);
    // =====================================
    // FORM LOADING STATE
    // =====================================
    const [loading, setLoading] = useState(false);
    // =====================================
    // FETCH ROLE API START
    // =====================================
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
                if (controller.signal.aborted) return;
                if (!Array.isArray(data.data)) {
                    throw new Error("Invalid role response");

                }
                // Create empty role array
                const activeRoles: Role[] = [];
                // Store only active roles
                for (let i = 0; i < data.data.length; i++) {
                    if (data.data[i].isActive === true) {
                        activeRoles.push(data.data[i]);

                    }

                }
                setRoles(activeRoles);
            } 
            catch (error) {
                if (controller.signal.aborted) return;
                console.error("Role fetch failed:", error);
                setRolesError(true);
                toast.error("Unable to load roles");
            } 
            finally {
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
    // =====================================
    // FETCH ROLE API END
    // =====================================

    // =====================================
    // FETCH PERMISSION API START
    // =====================================

    useEffect(function () {
        const controller = new AbortController();
        async function fetchPermissions() {
            try {
                setPermissionsLoading(true);
                setPermissionsError(false);
                const response = await fetch(
                    `${API_URL}/api/Get-permission`,
                    { signal: controller.signal }
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch permissions");
                }
                const data = await response.json();
                if (controller.signal.aborted) return;
                if (!Array.isArray(data.data)) {
                    throw new Error("Invalid permission response");
                }
                // Create empty permission array
                const activePermissions: Permission[] = [];
                // Store only active permissions
                for (let i = 0; i < data.data.length; i++) {
                    if (data.data[i].isActive === true) {
                        activePermissions.push(data.data[i]);
                    }
                }
                setPermissions(activePermissions);
            } 
            catch (error) {
                if (controller.signal.aborted) return;
                console.error("Permission fetch failed:", error);
                setPermissionsError(true);
                toast.error("Unable to load permissions");
            } 
            finally {

                if (!controller.signal.aborted) {

                    setPermissionsLoading(false);

                }

            }

        }


        fetchPermissions();


        return function () {

            controller.abort();

        };

    }, []);


    // =====================================
    // FETCH PERMISSION API END
    // =====================================



    // =====================================
    // COMBINED LOADING AND ERROR
    // =====================================

    const dataLoading = rolesLoading || permissionsLoading;
    const dataError = rolesError || permissionsError;
    // =====================================
    // GET SELECTED ROLE
    // =====================================
    let selectedRole: Role | undefined;
    for (let i = 0; i < roles.length; i++) {
        if (roles[i]._id === roleId) {
            selectedRole = roles[i];
            break;
        }
    }



    // =====================================
    // SELECT AND UNSELECT PERMISSIONS
    // =====================================

    function handlePermissionChange(permissionId: string,checked: boolean) 
    
    {

        // STEP 1: Create empty array
        const permissionList: string[] = [];
        // STEP 2: Copy previously selected permissions
        for (let i = 0; i < selectedPermissions.length; i++) {
            if (selectedPermissions[i] !== permissionId) {
                permissionList.push(selectedPermissions[i]);
            }
        }
        // STEP 3: Add permission if checkbox is checked
        if (checked === true) 
            {
            permissionList.push(permissionId);
        }
        // STEP 4: Update React state
        setSelectedPermissions(permissionList);
    }



    // =====================================
    // SELECT ALL PERMISSIONS
    // BEGINNER LEVEL CODE
    // =====================================
    function handleSelectAll(checked: boolean) {
        // STEP 1: Create empty array
        const permissionList: string[] = [];
        // STEP 2: Check select all status
        if (checked === true) {
            // STEP 3: Store all permission IDs
            for (let i = 0; i < permissions.length; i++) {
                permissionList.push(permissions[i]._id);
            }
        }
        // STEP 4: Update React state
        setSelectedPermissions(permissionList);
    }
    // =====================================
    // GET UNIQUE MODULES
    // =====================================
    const modules: string[] = [];
    for (let i = 0; i < permissions.length; i++) {
        const moduleName = permissions[i].module;
        if (!modules.includes(moduleName)) {
            modules.push(moduleName);
        }
    }
    // =====================================
    // RESET FORM
    // =====================================

    function resetForm() {
        setRoleId("");
        setSelectedPermissions([]);
    }
    // =====================================
    // CREATE ROLE PERMISSION MAPPING API
    // =====================================
    async function handleCreateMapping(event: FormEvent<HTMLFormElement>) 
    {
        event.preventDefault();
        if (loading || dataLoading || dataError) return;
        // STEP 1: Validate role
        if (!roleId) {
            toast.error("Please select a role");
            return;
        }

        // STEP 2: Validate permissions
        if (selectedPermissions.length === 0) {
            toast.error("Please select at least one permission");
            return;
        }
        // STEP 3: Create counters
        let successCount = 0;
        let duplicateCount = 0;
        // Store successfully processed permission IDs
        const completedIds: string[] = [];
        try {
            setLoading(true);
            // STEP 4: Loop through selected permissions
            for (let i = 0; i < selectedPermissions.length; i++)
                 {
                // Get permission ID
                const permissionId = selectedPermissions[i];
                // STEP 5: Call mapping API
                const response = await fetch(
                    `${API_URL}/api/Map-permission`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({

                            roleId: roleId,

                            permissionId: permissionId

                        })

                    }
                );
                const data = await response.json();
                // STEP 6: Check duplicate mapping
                if (response.status === 409) {
                    duplicateCount++;
                    completedIds.push(permissionId);
                    continue;
                }
                // STEP 7: Check unsuccessful response
                if (!response.ok || !data.success) {
                    toast.error(
                        data.message || "Unable to assign permission"
                    );
                    return;
                }

                // STEP 8: Increase success count
                successCount++;
                // Store successfully assigned permission ID
                completedIds.push(permissionId);
            }
            // STEP 9: Show success message

            if (successCount > 0) 
                {

                toast.success(
                    `${successCount} permissions assigned successfully`
                );

            }



            // STEP 10: Show duplicate message

            if (duplicateCount > 0) {

                toast(
                    `${duplicateCount} permissions already assigned`
                );

            }



            // STEP 11: Reset form

            resetForm();



        } catch (error) {

            console.error(
                "Role Permission Mapping Error:",
                error
            );

            toast.error(
                "Unable to complete permission mapping"
            );



        } finally {


            // Create empty array

            const remainingPermissions: string[] = [];



            // Keep only unprocessed permission IDs

            for (let i = 0; i < selectedPermissions.length; i++) {


                const permissionId = selectedPermissions[i];


                if (!completedIds.includes(permissionId)) {

                    remainingPermissions.push(permissionId);

                }

            }



            setSelectedPermissions(remainingPermissions);


            setLoading(false);

        }

    }



    // =====================================
    // FRONTEND UI START
    // =====================================

    return (

        <div className="rc-page">


            {/* =====================================
                TOP BREADCRUMB
            ===================================== */}

            <div className="rc-topbar">

                <strong>MASTER MANAGEMENT</strong>

                <div className="rc-breadcrumb">

                    <span>Master</span>

                    <span>/</span>

                    <strong>Role Permission Mapping</strong>

                </div>

            </div>



            {/* =====================================
                PAGE HEADING
            ===================================== */}

            <div className="rc-page-heading">

                <div>

                    <h1>Role Permission Mapping</h1>

                    <p>
                        Assign and manage permissions for application roles.
                    </p>

                </div>

            </div>



            {/* =====================================
                FORM START
            ===================================== */}

            <form onSubmit={handleCreateMapping}>


                <div className="rc-content-grid">



                    {/* =====================================
                        LEFT SIDE FORM CARD
                    ===================================== */}

                    <section className="rc-form-card">



                        {/* CARD HEADER */}

                        <div className="rc-card-title">

                            <div className="rc-section-heading">

                                <div className="rc-section-heading-icon">

                                    <ShieldCheck size={22} />

                                </div>


                                <div>

                                    <h2>Permission Details</h2>

                                    <p>
                                        Configure permissions for selected role
                                    </p>

                                </div>

                            </div>


                            <span className="rc-required-text">

                                * Required Fields

                            </span>

                        </div>



                        {/* FORM FIELD GRID */}

                        <div className="rc-form-grid">



                            {/* =====================================
                                ROLE SELECT OPTION
                            ===================================== */}

                            <div className="rc-field rc-full-width">

                                <label htmlFor="roleId">

                                    SELECT ROLE <span>*</span>

                                </label>


                                <select
                                    id="roleId"
                                    name="roleId"
                                    className="rc-role-select"
                                    value={roleId}

                                    disabled={
                                        loading ||
                                        rolesLoading ||
                                        rolesError
                                    }

                                    onChange={function (event) {

                                        setRoleId(event.target.value);

                                        setSelectedPermissions([]);

                                    }}
                                >


                                    <option value="">

                                        {rolesLoading
                                            ? "Loading roles..."
                                            : "Select Role"}

                                    </option>



                                    {roles.map(function (role) {

                                        return (

                                            <option
                                                key={role._id}
                                                value={role._id}
                                            >

                                                {role.name}

                                            </option>

                                        );

                                    })}

                                </select>



                                {rolesError && (

                                    <p className="rc-required-text">

                                        Unable to load roles

                                    </p>

                                )}



                                {!rolesLoading &&
                                    !rolesError &&
                                    roles.length === 0 && (

                                        <p>No active roles available.</p>

                                    )}

                            </div>



                            {/* =====================================
                                AVAILABLE PERMISSIONS
                            ===================================== */}

                            <div className="rc-field rc-full-width">

                                <label>

                                    AVAILABLE PERMISSIONS <span>*</span>

                                </label>



                                <div className="rc-permission-toolbar">



                                    {/* SELECT ALL CHECKBOX */}

                                    <label className="rc-select-all">

                                        <input
                                            type="checkbox"

                                            disabled={
                                                loading ||
                                                permissionsLoading ||
                                                permissionsError ||
                                                permissions.length === 0
                                            }

                                            checked={
                                                permissions.length > 0 &&
                                                selectedPermissions.length ===
                                                permissions.length
                                            }

                                            onChange={function (event) {

                                                handleSelectAll(
                                                    event.target.checked
                                                );

                                            }}
                                        />


                                        <span>

                                            Select All Permissions

                                        </span>

                                    </label>



                                    <span className="rc-permission-count">

                                        {selectedPermissions.length} /{" "}
                                        {permissions.length} Selected

                                    </span>

                                </div>



                                {/* PERMISSION LOADING */}

                                {permissionsLoading && (

                                    <p>Loading permissions...</p>

                                )}



                                {/* PERMISSION ERROR */}

                                {permissionsError && (

                                    <p className="rc-required-text">

                                        Unable to load permissions

                                    </p>

                                )}



                                {/* EMPTY PERMISSIONS */}

                                {!permissionsLoading &&
                                    !permissionsError &&
                                    permissions.length === 0 && (

                                        <p>No active permissions available.</p>

                                    )}



                                {/* =====================================
                                    MODULE WISE PERMISSIONS
                                ===================================== */}

                                {!permissionsLoading &&
                                    !permissionsError &&

                                    modules.map(function (moduleName) {

                                        return (

                                            <div
                                                className="rc-permission-module"
                                                key={moduleName}
                                            >



                                                {/* MODULE HEADER */}

                                                <div className="rc-module-header">

                                                    <ShieldCheck size={17} />

                                                    <h3>

                                                        {moduleName} Management

                                                    </h3>

                                                </div>



                                                {/* PERMISSION GRID */}

                                                <div className="rc-permission-grid">


                                                    {permissions.map(function (permission) {


                                                        // Show only matching module permissions

                                                        if (permission.module !== moduleName) {

                                                            return null;

                                                        }



                                                        return (

                                                            <label
                                                                key={permission._id}

                                                                className={
                                                                    selectedPermissions.includes(permission._id)
                                                                        ? "rc-permission-option selected"
                                                                        : "rc-permission-option"
                                                                }
                                                            >



                                                                <input
                                                                    type="checkbox"
                                                                    name="permissionId"
                                                                    value={permission._id}
                                                                    disabled={loading}

                                                                    checked={
                                                                        selectedPermissions.includes(
                                                                            permission._id
                                                                        )
                                                                    }

                                                                    onChange={function (event) {

                                                                        handlePermissionChange(
                                                                            event.target.value,
                                                                            event.target.checked
                                                                        );

                                                                    }}
                                                                />



                                                                <div className="rc-permission-details">

                                                                    <strong>

                                                                        {permission.name}

                                                                    </strong>


                                                                    <small>

                                                                        {permission.code}

                                                                    </small>

                                                                </div>

                                                            </label>

                                                        );

                                                    })}

                                                </div>

                                            </div>

                                        );

                                    })}

                            </div>

                        </div>



                        {/* =====================================
                            INFORMATION STRIP
                        ===================================== */}

                        <div className="rc-info-strip">

                            <Info size={18} />

                            <p>

                                Selected permissions will be assigned
                                to the selected role. Make sure you assign
                                only the required permissions.

                            </p>

                        </div>

                    </section>



                    {/* =====================================
                        RIGHT SIDE PANEL
                    ===================================== */}

                    <aside className="rc-side-panel">



                        {/* MAPPING SUMMARY */}

                        <section className="rc-status-card">

                            <h2>Mapping Summary</h2>



                            <div className="rc-field">

                                <label>SELECTED ROLE</label>



                                <div className="rc-readonly-status">

                                    <span
                                        className={
                                            roleId
                                                ? "rc-status-dot active"
                                                : "rc-status-dot inactive"
                                        }
                                    />


                                    {selectedRole
                                        ? selectedRole.name
                                        : "Not Selected"}

                                </div>

                            </div>



                            <div className="rc-mapping-stat">

                                <span>Available Permissions</span>

                                <strong>

                                    {permissions.length}

                                </strong>

                            </div>



                            <div className="rc-mapping-stat">

                                <span>Selected Permissions</span>

                                <strong>

                                    {selectedPermissions.length}

                                </strong>

                            </div>



                            <div className="rc-mapping-stat">

                                <span>Unselected Permissions</span>

                                <strong>

                                    {permissions.length -
                                        selectedPermissions.length}

                                </strong>

                            </div>



                            {/* PROGRESS BAR */}

                            <div className="rc-permission-progress">

                                <div
                                    className="rc-permission-progress-fill"

                                    style={{

                                        width: permissions.length > 0

                                            ? `${(selectedPermissions.length /
                                                permissions.length) * 100}%`

                                            : "0%"

                                    }}
                                />

                            </div>

                        </section>



                        {/* =====================================
                            GUIDELINES CARD
                        ===================================== */}

                        <section className="rc-suggestion-card">

                            <div className="rc-suggestion-heading">

                                <Sparkles size={19} />

                                <h3>Mapping Guidelines</h3>

                            </div>



                            <p>

                                Assign permissions according to the
                                responsibilities of the selected role.

                            </p>



                            <div className="rc-suggestion-note">

                                <CircleCheck size={17} />

                                <span>

                                    Only active roles and permissions
                                    are available for mapping.

                                </span>

                            </div>

                        </section>



                        {/* =====================================
                            LIVE PREVIEW CARD
                        ===================================== */}

                        <section className="rc-preview-card">

                            <h2>Live Mapping Preview</h2>



                            <div className="rc-preview-body">



                                <div className="rc-preview-icon">

                                    <ShieldCheck size={23} />

                                </div>



                                <div className="rc-preview-details">

                                    <strong>

                                        {selectedRole
                                            ? selectedRole.name
                                            : "Select Role"}

                                    </strong>



                                    <p>

                                        {selectedPermissions.length} permissions
                                        selected for this role.

                                    </p>



                                    <span
                                        className={
                                            roleId
                                                ? "rc-preview-badge active"
                                                : "rc-preview-badge inactive"
                                        }
                                    >

                                        {roleId
                                            ? "Role Selected"
                                            : "Pending Selection"}

                                    </span>

                                </div>

                            </div>

                        </section>

                    </aside>

                </div>



                {/* =====================================
                    BOTTOM ACTION BAR
                ===================================== */}

                <div className="rc-bottom-bar">



                    <div className="rc-field-footer">

                        <span>
                            {selectedPermissions.length} permissions selected
                        </span>

                    </div>
                    <div className="rc-bottom-actions">
                        {/* RESET BUTTON */}
                        <button
                            type="button"
                            className="rc-reset-btn"
                            onClick={resetForm}
                            disabled={loading}
                        >

                            <RotateCcw size={17} />

                            Reset

                        </button>



                        {/* SAVE BUTTON */}

                        <button
                            type="submit"
                            className="rc-submit-btn"

                            disabled={
                                loading ||
                                dataLoading ||
                                dataError ||
                                !roleId ||
                                selectedPermissions.length === 0
                            }
                        >


                            {loading
                                ? <Check size={17} />
                                : <Save size={17} />
                            }


                            {loading
                                ? "Saving..."
                                : "Save Mapping"
                            }

                        </button>

                    </div>

                </div>

            </form>

        </div>

    );

}