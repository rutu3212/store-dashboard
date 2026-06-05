import express from "express";
import { addStore, getAllStores } from "../controllers/store.controller.js";

const router = express.Router();

// CREATE STORE
router.post("/stores", addStore);

// GET ALL STORES
router.get("/stores", getAllStores);

export default router;

