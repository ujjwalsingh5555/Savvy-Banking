import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Customers from "../pages/Customers";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Is parent route ke child pages AdminLayout ke Outlet mein aate hain. */}
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/accounts" element={<h1>Accounts</h1>} />
          <Route path="/loans" element={<h1>Loans</h1>} />
          <Route path="/transactions" element={<h1>Transactions</h1>} />
          <Route path="/profile" element={<h1>My Profile</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
