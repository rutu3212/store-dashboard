import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white p-5">
      <h2 className="text-xl font-bold mb-6">Store Dashboard</h2>

      <nav className="flex flex-col gap-3">
        <NavLink to="/admin" className="hover:bg-gray-700 p-2 rounded">
          Admin Dashboard
        </NavLink>

        <NavLink to="/owner" className="hover:bg-gray-700 p-2 rounded">
          Owner Dashboard
        </NavLink>

        <NavLink to="/user" className="hover:bg-gray-700 p-2 rounded">
          User Dashboard
        </NavLink>
      </nav>
    </div>
  );
}