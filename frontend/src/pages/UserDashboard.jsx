import { useState } from "react";
import "./UserDashboard.css";

export default function UserDashboard() {

  /* ================= LOGIN ================= */
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* ================= STORES ================= */
  const [stores, setStores] = useState([
    { id: 1, name: "Tech World", address: "Pune", rating: 4.5, userRating: null },
    { id: 2, name: "Food Corner", address: "Mumbai", rating: 4.0, userRating: null },
    { id: 3, name: "Mobile Hub", address: "Delhi", rating: 3.8, userRating: null },
  ]);

  const [search, setSearch] = useState("");

  /* ================= LOGIN ================= */
  const loginUser = () => {
    if (login.email && login.password) {
      setIsLoggedIn(true);
      alert("Login Successful ✅");
    } else {
      alert("Enter email & password");
    }
  };

  /* ================= RATING ================= */
  const submitRating = (id, value) => {
    setStores((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, userRating: value } : s
      )
    );
  };

  /* ================= FILTER ================= */
  const filteredStores = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">

      {/* ================= LEFT PANEL (LOGIN) ================= */}
      <div className="left-panel">

        <h2>User Login</h2>

        <input
          placeholder="Email"
          value={login.email}
          onChange={(e) =>
            setLogin({ ...login, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={login.password}
          onChange={(e) =>
            setLogin({ ...login, password: e.target.value })
          }
        />

        <button onClick={loginUser}>
          {isLoggedIn ? "Logged In ✅" : "Login"}
        </button>

        <p className="status">
          Status: {isLoggedIn ? "Active 🟢" : "Not Logged In 🔴"}
        </p>

      </div>

      {/* ================= RIGHT PANEL (STORES) ================= */}
      <div className="right-panel">

        <h1>User Dashboard</h1>

        <input
          className="search"
          placeholder="Search store..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>Stores</h3>

        {filteredStores.map((s) => (
          <div key={s.id} className="store-card">

            <h3>{s.name}</h3>

            <p>📍 {s.address}</p>

            <p>⭐ Overall Rating: {s.rating}</p>

            <p>
              👤 Your Rating:{" "}
              {s.userRating ? s.userRating : "Not Rated"}
            </p>

            <div className="rating-buttons">
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  key={r}
                  onClick={() => submitRating(s.id, r)}
                >
                  {r}
                </button>
              ))}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}