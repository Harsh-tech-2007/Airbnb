/**
 * isLoggedIn middleware — protects routes that require authentication.
 * Returns a 401 JSON response if the user is not logged in.
 */
exports.isLoggedIn = (req, res, next) => {
  if (req.isLoggedIn) {
    return next();
  }
  return res.status(401).json({ error: "Unauthorized. Please log in." });
};
