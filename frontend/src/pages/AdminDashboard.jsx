import { useState } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([
    { name: "Amit", email: "amit@gmail.com", address: "Pune", role: "Admin" },
    { name: "Rahul", email: "rahul@gmail.com", address: "Mumbai", role: "User" },
  ]);

  const [stores] = useState([
    { name: "Store A", email: "a@store.com", address: "Pune", rating: 4.5 },
    { name: "Store B", email: "b@store.com", address: "Mumbai", rating: 3.9 },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    role: "User",
  });

  const [search, setSearch] = useState("");

  const addUser = () => {
    if (!form.name || !form.email) return;
    setUsers([...users, form]);

    setForm({ name: "", email: "", address: "", role: "User" });
  };

  const filteredUsers = users.filter((u) =>
    Object.values(u).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-container">

      {/* TITLE */}
      <div className="admin-title">Admin Dashboard</div>

      {/* STATS */}
      <div className="admin-cards">
        <div className="admin-card">👤 Users: {users.length}</div>
        <div className="admin-card">🏬 Stores: {stores.length}</div>
        <div className="admin-card">⭐ Ratings: {stores.length}</div>
      </div>

      {/* ADD USER */}
      <div className="section-title">Add New User</div>

      <div className="form-box">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option>User</option>
          <option>Admin</option>
        </select>

        <button onClick={addUser}>Add User</button>
      </div>

      {/* SEARCH */}
      <div className="section-title">Search Users</div>

      <input
        className="search-box"
        placeholder="Search by name, email, role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* USERS TABLE */}
      <div className="section-title">Users List</div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* STORES TABLE */}
      <div className="section-title">Stores List</div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {stores.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}