import { useState } from "react";
import "./Account.css";

export default function Account() {

  const [user] = useState({
    name: "Rutuja Nalawade",
    email: "rutuja@gmail.com",
    address: "Pune",
    role: "User",
    createdAt: "01 Jan 2026",
    lastLogin: "04 June 2026",
  });

  /* ================= STATES ================= */
  const [openSlider, setOpenSlider] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [edit, setEdit] = useState({ ...user });

  const [password, setPassword] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
  });

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [signup, setSignup] = useState({
    name: "",
    email: "",
    password: "",
  });

  /* ================= FUNCTIONS ================= */
  const updateProfile = () => {
    setOpenSlider(false);
    alert("Profile updated ✅");
  };

  const updatePassword = () => {
    if (password.newPass !== password.confirmPass) {
      alert("Password mismatch ❌");
      return;
    }

    setPassword({ oldPass: "", newPass: "", confirmPass: "" });
    setShowPassword(false);
    alert("Password updated ✅");
  };

  const handleLogin = () => {
    alert("Login successful ✅");
    setShowLogin(false);
  };

  const handleSignup = () => {
    alert("Signup successful ✅");
    setShowSignup(false);
  };

  return (
    <div className="account-container">

      {/* ================= GRID ================= */}
      <div className="grid-container">

        {/* PROFILE */}
        <div className="card">
          <h2>👤 Profile</h2>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Address:</b> {user.address}</p>
          <p><b>Role:</b> {user.role}</p>

          <button onClick={() => setOpenSlider(true)}>
            Edit Profile
          </button>
        </div>

        {/* PASSWORD */}
        <div className="card">
          <h2>🔐 Password</h2>

          <button onClick={() => setShowPassword(true)}>
            Update Password
          </button>
        </div>

        {/* SECURITY */}
        <div className="card">
          <h2>🔒 Security</h2>

          <button onClick={() => setShowSecurity(true)}>
            View Security Info
          </button>
        </div>

        {/* LOGIN / SIGNUP */}
        <div className="card">
          <h2>🔑 Account Access</h2>

          <button onClick={() => setShowLogin(true)}>
            Login
          </button>

          <button onClick={() => setShowSignup(true)}>
            Signup
          </button>
        </div>

      </div>

      {/* ================= SLIDER ================= */}
      <div className={`slider ${openSlider ? "active" : ""}`}>
        <h2>✏️ Update Profile</h2>

        <input
          value={edit.name}
          onChange={(e) => setEdit({ ...edit, name: e.target.value })}
          placeholder="Name"
        />

        <input
          value={edit.email}
          onChange={(e) => setEdit({ ...edit, email: e.target.value })}
          placeholder="Email"
        />

        <input
          value={edit.address}
          onChange={(e) => setEdit({ ...edit, address: e.target.value })}
          placeholder="Address"
        />

        <button onClick={updateProfile}>Update</button>

        <button className="close-btn" onClick={() => setOpenSlider(false)}>
          Close
        </button>
      </div>

      {/* ================= PASSWORD MODAL ================= */}
      {showPassword && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>🔐 Update Password</h2>

            <input
              type="password"
              placeholder="Old Password"
              value={password.oldPass}
              onChange={(e) =>
                setPassword({ ...password, oldPass: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="New Password"
              value={password.newPass}
              onChange={(e) =>
                setPassword({ ...password, newPass: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={password.confirmPass}
              onChange={(e) =>
                setPassword({ ...password, confirmPass: e.target.value })
              }
            />

            <button onClick={updatePassword}>Save</button>

            <button className="close-btn" onClick={() => setShowPassword(false)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* ================= SECURITY MODAL ================= */}
      {showSecurity && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>🔒 Security Info</h2>

            <p><b>Created:</b> {user.createdAt}</p>
            <p><b>Last Login:</b> {user.lastLogin}</p>
            <p><b>Status:</b> Active 🟢</p>

            <button className="close-btn" onClick={() => setShowSecurity(false)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* ================= LOGIN MODAL ================= */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>🔑 Login</h2>

            <input
              placeholder="Email"
              value={login.email}
              onChange={(e) => setLogin({ ...login, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Password"
              value={login.password}
              onChange={(e) => setLogin({ ...login, password: e.target.value })}
            />

            <button onClick={handleLogin}>Login</button>

            <button className="close-btn" onClick={() => setShowLogin(false)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* ================= SIGNUP MODAL ================= */}
      {showSignup && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>📝 Signup</h2>

            <input
              placeholder="Name"
              value={signup.name}
              onChange={(e) => setSignup({ ...signup, name: e.target.value })}
            />

            <input
              placeholder="Email"
              value={signup.email}
              onChange={(e) => setSignup({ ...signup, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Password"
              value={signup.password}
              onChange={(e) =>
                setSignup({ ...signup, password: e.target.value })
              }
            />

            <button onClick={handleSignup}>Signup</button>

            <button className="close-btn" onClick={() => setShowSignup(false)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* BACKDROP */}
      {openSlider && (
        <div className="backdrop" onClick={() => setOpenSlider(false)} />
      )}

    </div>
  );
}