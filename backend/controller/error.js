/**
 * Global error handler — returns JSON 404 for unknown routes.
 */
exports.error = (req, res, next) => {
  res.status(404).json({ error: "Route not found" });
};
