import db from "../config/db.js";

// ADD RATING
export const createRating = (data, callback) => {
  const sql =
    "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)";
  db.query(sql, [data.user_id, data.store_id, data.rating], callback);
};

// GET RATINGS BY STORE
export const getRatingsByStore = (storeId, callback) => {
  const sql = "SELECT * FROM ratings WHERE store_id = ?";
  db.query(sql, [storeId], callback);
};