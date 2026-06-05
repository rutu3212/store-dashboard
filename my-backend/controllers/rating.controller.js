import {
  createRating,
  getRatingsByStore
} from "../models/rating.model.js";

// ADD RATING
export const addRating = (req, res) => {
  const { user_id, store_id, rating } = req.body;

  createRating({ user_id, store_id, rating }, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ msg: "Rating added successfully", result });
  });
};

// GET RATINGS BY STORE
export const getStoreRatings = (req, res) => {
  const storeId = req.params.storeId;

  getRatingsByStore(storeId, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
};