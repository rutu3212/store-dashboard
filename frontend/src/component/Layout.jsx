
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div>
      {/* Top Navbar */}
      <Navbar />

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content (IMPORTANT) */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

