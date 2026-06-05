// ADMIN CHECK
export const isAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ msg: "Access denied: Admin only" });
  }
  next();
};

// STORE OWNER CHECK
export const isOwner = (req, res, next) => {
  if (req.user.role !== "OWNER") {
    return res.status(403).json({ msg: "Access denied: Owner only" });
  }
  next();
};