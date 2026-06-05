import express from "express";
import {
  addRating,
  getStoreRatings
} from "../controllers/rating.controller.js";

const router = express.Router();

// ADD RATING
router.post("/ratings", addRating);

// GET RATINGS BY STORE
router.get("/ratings/:storeId", getStoreRatings);

export default router;