import db from "../config/db.js";

// CREATE USER
export const createUser = (data, callback) => {
  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [data.name, data.email, data.password], callback);
};

// GET ALL USERS
export const getUsers = (callback) => {
  const sql = "SELECT * FROM users";
  db.query(sql, callback);
};

// UPDATE USER
export const updateUser = (id, data, callback) => {
  const sql = "UPDATE users SET name=?, email=?, password=? WHERE id=?";
  db.query(sql, [data.name, data.email, data.password, id], callback);
};

// DELETE USER
export const deleteUser = (id, callback) => {
  const sql = "DELETE FROM users WHERE id=?";
  db.query(sql, [id], callback);
};