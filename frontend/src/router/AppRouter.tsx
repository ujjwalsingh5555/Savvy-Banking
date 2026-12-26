
import {BrowserRouter,Navigate,Route,Routes} from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
// Authentication Pages
import Signup from "../pages/Signup";
import Login from "../pages/Login";
// Admin Pages
import Dashboard from "../pages/Dashboard";
import Role from "../pages/Role";
import PermissionCreate from  "../pages/Permission";
import BranchCreate from  "../pages/Branch-create";
import RolePermissionCreate from "../pages/permissionrolemap";
import Empbranchmapp from "../pages/Empbranchmapp";
import BranchAssignmentReport from "../pages/branchreport";
import RoleReport from "../pages/Rolereport";
import Docmaster from "../pages/Doccreate.js";
import Createcustomers from "../pages/Createcustomer.js";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =====================================
            PUBLIC ROUTES
        ===================================== */}
        <Route
          path="/"
          element={<Navigate to="/signup" replace />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* =====================================
            ADMIN LAYOUT
            All child routes render in Outlet
        ===================================== */}

        <Route element={<AdminLayout />}>

          {/* DASHBOARD */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* CUSTOMERS */}

          <Route
            path="/permission"
            element={<PermissionCreate />}
          />

          {/* ACCOUNTS */}

          <Route
            path="/BranchCreate"
            element={<BranchCreate/>}
          />

          {/* LOANS */}

          <Route
            path="/permissionrolemap"
            element={<RolePermissionCreate/>}
          />

          {/* TRANSACTIONS */}

          <Route
            path="/Emp-branch-map"
            element={<Empbranchmapp/>}
          />

          {/* ROLES & PERMISSIONS */}

          <Route
            path="/branch-aign-report"
            element={<BranchAssignmentReport/>}
          />

          <Route
            path="/roles/create"
            element={<Role />}
          />

          {/* REPORTS */}

          <Route
            path="/reports"
            element={<h1>Reports</h1>}
          />

          {/* PROFILE */}

          <Route
            path="/RoleReport"
            element={<RoleReport/>}
          />
          <Route
          path="/Docmaster"
          element={<Docmaster/>}
        />
        <Route
          path="/createcustomer"
          element={<Createcustomers/>}
        />

        </Route>

      

        {/* =====================================
            UNKNOWN ROUTE
        ===================================== */}

        {/* <Route
          path="/Docmaster"
          element={<Docmaster/>}
        /> */}

      </Routes>
    </BrowserRouter>
  );
}
