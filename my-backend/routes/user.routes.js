import express from "express";
import {
  addUser,
  getAllUsers,
  editUser,
  removeUser
} from "../controllers/user.controller.js";

const router = express.Router();

// 👤 CREATE USER (REGISTER)
router.post("/users", addUser);

// 📄 GET ALL USERS
router.get("/users", getAllUsers);

// ✏️ UPDATE USER
router.put("/users/:id", editUser);

// ❌ DELETE USER
router.delete("/users/:id", removeUser);

export default router;