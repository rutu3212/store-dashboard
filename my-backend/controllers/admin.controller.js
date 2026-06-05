import User from "../models/user.model.js";
import Store from "../models/store.model.js";
import Rating from "../models/rating.model.js";

// DASHBOARD DATA
export const dashboard = async (req, res) => {
  try {
    const users = await User.count();
    const stores = await Store.count();
    const ratings = await Rating.count();

    res.json({
      users,
      stores,
      ratings,
    });
  } catch (err) {
    res.status(500).json(err);
  }
};