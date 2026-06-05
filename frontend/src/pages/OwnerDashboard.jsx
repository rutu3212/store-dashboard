import { useState } from "react";
import "./OwnerDashboard.css";

export default function OwnerDashboard() {
  // ---------- LOGIN STATE ----------
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // ---------- USERS WHO RATED STORE ----------
  const [ratingsUsers] = useState([
    { name: "Amit Sharma", email: "amit@gmail.com", rating: 4 },
    { name: "Neha Patil", email: "neha@gmail.com", rating: 5 },
    { name: "Ravi Kumar", email: "ravi@gmail.com", rating: 3 },
  ]);

  // ---------- PASSWORD ----------
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // ---------- FORM (VALIDATION DEMO) ----------
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  // ---------- AVERAGE RATING ----------
  const avgRating =
    ratingsUsers.reduce((acc, u) => acc + u.rating, 0) /
    ratingsUsers.length;

  // ---------- VALIDATION ----------
  const validateForm = () => {
    let err = {};

    // NAME
    if (form.name.length < 20 || form.name.length > 60) {
      err.name = "Name must be 20-60 characters";
    }

    // EMAIL
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      err.email = "Invalid email format";
    }

    // ADDRESS
    if (form.address.length > 400) {
      err.address = "Address must be max 400 characters";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ---------- PASSWORD VALIDATION ----------
  const validatePassword = (pwd) => {
    const hasUpper = /[A-Z]/.test(pwd);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    const length = pwd.length >= 8 && pwd.length <= 16;

    return hasUpper && hasSpecial && length;
  };

  // ---------- UPDATE PASSWORD ----------
  const updatePassword = () => {
    if (!validatePassword(password)) {
      setMsg("❌ Password invalid (8-16 chars, 1 uppercase, 1 special char)");
      return;
    }

    setMsg("✅ Password updated successfully");
    setPassword("");
  };

  // ---------- LOGOUT ----------
  const logout = () => {
    setIsLoggedIn(false);
  };

  // ---------- LOGIN SCREEN ----------
  if (!isLoggedIn) {
    return (
      <div className="owner-container">
        <h2>You are logged out</h2>
        <button onClick={() => setIsLoggedIn(true)}>Login Again</button>
      </div>
    );
  }

  return (
    <div className="owner-container">

      <h1 className="owner-title">Owner Dashboard</h1>

      {/* ---------- AVERAGE RATING ---------- */}
      <div className="owner-card">
        ⭐ Average Rating: {avgRating.toFixed(1)} / 5
      </div>

      {/* ---------- USERS LIST ---------- */}
      <h2 className="section-title">
        Users Who Submitted Ratings
      </h2>

      <table className="owner-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {ratingsUsers.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>⭐ {u.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---------- UPDATE PASSWORD ---------- */}
      <h2 className="section-title">Update Password</h2>

      <div className="owner-form">

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={updatePassword}>
          Update Password
        </button>

        <p className="error-text">{msg}</p>
      </div>

      {/* ---------- VALIDATION FORM ---------- */}
      <h2 className="section-title">Owner Form Validation</h2>

      <div className="owner-form">

        <input
          placeholder="Name (20-60 chars)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <p className="error-text">{errors.name}</p>

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <p className="error-text">{errors.email}</p>

        <input
          placeholder="Address (max 400 chars)"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <p className="error-text">{errors.address}</p>

        <button onClick={validateForm}>
          Validate Form
        </button>

      </div>

      {/* ---------- LOGOUT ---------- */}
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

    </div>
  );
}