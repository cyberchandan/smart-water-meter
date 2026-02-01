import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import WaterUsage from "./pages/WaterUsage";
import BillsPayments from "./pages/BillsPayments";
import Profile from "./pages/Profile";
import ReportIssue from "./pages/ReportIssue";
import Auth from "./pages/Auth"; // 👈 login/register screen

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(true); // app start = logged in

  // 👉 LOGOUT
  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  // 👉 LOGIN / REGISTER SUCCESS
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setActivePage("Dashboard");
  };

  // 🔐 IF NOT LOGGED IN → SHOW LOGIN / REGISTER
  if (!isAuthenticated) {
    return <Auth onSuccess={handleAuthSuccess} />;
  }

  // ✅ LOGGED IN UI
  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />

      <div className="content">
        <Navbar />

        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "Water Usage" && <WaterUsage />}
        {activePage === "Bills & Payments" && <BillsPayments />}
        {activePage === "Profile" && <Profile />}
        {activePage === "Report Issue" && <ReportIssue />}
      </div>
    </div>
  );
}
