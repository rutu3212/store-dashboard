

import db from "../config/db.js";

// ADD STORE
export const createStore = (data, callback) => {
  const sql = "INSERT INTO stores (name, location) VALUES (?, ?)";
  db.query(sql, [data.name, data.location], callback);
};

// GET ALL STORES
export const getStores = (callback) => {
  const sql = "SELECT * FROM stores";
  db.query(sql, callback);
};