import "./Home.css";
import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Home() {

  const data = [
    { name: "Users", value: 120 },
    { name: "Stores", value: 45 },
    { name: "Ratings", value: 300 },
  ];

  return (
    <div className="home-container">

      {/* ================= HERO ================= */}
      <div className="hero">
        <h1>🏬 Store Rating System</h1>
        <p>
          Discover stores, submit ratings, and explore trusted reviews easily.
        </p>
      </div>

      {/* ================= STATS + CHART ================= */}
      <div className="section stats">

        <h2>📊 Platform Analytics</h2>

        <div className="grid">

          {/* ===== STATS CARDS ===== */}
          <div className="stat-card">
            <h3>120+</h3>
            <p>Users</p>
          </div>

          <div className="stat-card">
            <h3>45+</h3>
            <p>Stores</p>
          </div>

          <div className="stat-card">
            <h3>300+</h3>
            <p>Ratings</p>
          </div>

        </div>

        {/* ===== PIE CHART ===== */}
        <div className="chart-box">

          <h3>📊 System Overview</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* ================= FEATURES ================= */}
      <div className="section">

        <h2>✨ Features</h2>

        <div className="grid">
          <div className="card">⭐ Rate Stores (1–5)</div>
          <div className="card">🔍 Search Stores</div>
          <div className="card">🏬 View Store Listings</div>
          <div className="card">👤 Role Based System</div>
        </div>

      </div>

      {/* ================= STORE PREVIEW ================= */}
      <div className="section">

        <h2>🏬 Popular Stores</h2>

        <div className="grid">
          <div className="card">Tech World ⭐ 4.5</div>
          <div className="card">Food Corner ⭐ 4.0</div>
          <div className="card">Mobile Hub ⭐ 3.8</div>
        </div>

      </div>

      {/* ================= FOOTER ================= */}
      <div className="footer">
        <p>📧 support@storerating.com</p>
        <p>© 2026 Store Rating System</p>
      </div>

    </div>
  );
}