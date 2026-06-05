
import bcrypt from "bcryptjs";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser
} from "../models/user.model.js";

// ADD USER
export const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    createUser(
      { name, email, password: hashedPassword },
      (err, result) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ msg: "User created successfully", result });
      }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET USERS
export const getAllUsers = (req, res) => {
  getUsers((err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

// UPDATE USER
export const editUser = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  updateUser(id, data, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ msg: "User updated successfully", result });
  });
};

// DELETE USER
export const removeUser = (req, res) => {
  const id = req.params.id;

  deleteUser(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ msg: "User deleted successfully", result });
  });
};