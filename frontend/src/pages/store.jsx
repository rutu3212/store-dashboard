import { useEffect, useState } from "react";
import API from "../services/api";

export default function Stores() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    API.get("/stores")
      .then((res) => {
        setStores(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏬 Store Listings</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {stores.map((store) => (
          <div
            key={store.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              width: "200px",
              borderRadius: "10px",
            }}
          >
            <h3>🏬 {store.name}</h3>
            <p>📍 {store.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}