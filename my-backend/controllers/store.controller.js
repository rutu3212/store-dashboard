// // 
// import { createStore, getStores } from "../models/store.model.js";

// // ADD STORE
// export const addStore = (req, res) => {
//   const { name, location } = req.body;

//   createStore({ name, location }, (err, result) => {
//     if (err) {
//       return res.status(500).json({ error: err.message });
//     }

//     res.json({ msg: "Store added successfully", result });
//   });
// };

// // GET STORES
// export const getAllStores = (req, res) => {
//   getStores((err, results) => {
//     if (err) {
//       return res.status(500).json({ error: err.message });
//     }

//     res.json(results);
//   });
// };
import db from "../config/db.js";

// ADD STORE
export const addStore = (req, res) => {
  const { name, location } = req.body;

  const sql = "INSERT INTO stores (name, location) VALUES (?, ?)";

  db.query(sql, [name, location], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Store added successfully",
      id: result.insertId,
    });
  });
};

// GET ALL STORES
export const getAllStores = (req, res) => {
  const sql = "SELECT * FROM stores";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
};