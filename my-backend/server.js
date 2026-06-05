import express from "express";
import cors from "cors";

import userRoutes from "./routes/user.routes.js";
import storeRoutes from "./routes/store.routes.js";
import ratingRoutes from "./routes/rating.route.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route (important for debugging)
app.get("/", (req, res) => {
  res.send("🚀 Backend is working!");
});

// Routes
app.use("/api", userRoutes);
app.use("/api", storeRoutes);
app.use("/api", ratingRoutes);
app.use("/api", authRoutes);

// Server start
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});

