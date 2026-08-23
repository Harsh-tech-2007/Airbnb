const { check, validationResult } = require("express-validator");
const User = require("../models/user");

// GET /api/auth/me — return current session user (used by React on mount)
exports.getMe = (req, res) => {
  if (req.isLoggedIn && req.user) {
    return res.json({ isLoggedIn: true, user: req.user });
  }
  return res.json({ isLoggedIn: false, user: null });
};

// POST /api/auth/login
exports.postlogin = (req, res, next) => {
  const { email, password } = req.body;

  User.findByEmail(email)
    .then(([rows]) => {
      const user = rows[0];

      if (!user) {
        return res.status(422).json({ errors: ["User does not exist"] });
      }

      if (user.password !== password) {
        return res.status(422).json({ errors: ["Incorrect password"] });
      }

      req.session.isLoggedIn = true;
      req.session.user = user;

      req.session.save((err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: "Unable to create login session" });
        }
        return res.json({ success: true, user });
      });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// POST /api/auth/logout
exports.postlogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not log out" });
    }
    res.clearCookie("connect.sid");
    return res.json({ success: true });
  });
};

// POST /api/auth/signup
exports.postsignup = [
  check("name")
    .trim()
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters long")
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Name should contain only alphabets"),

  check("email")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password should be at least 8 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password should contain at least one uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Password should contain at least one lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Password should contain at least one number")
    .trim(),

  check("confirmPassword")
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),

  check("userType")
    .notEmpty()
    .withMessage("Please select a user type")
    .isIn(["user", "host"])
    .withMessage("Invalid user type"),

  check("terms").custom((value) => {
    if (value !== true && value !== "on" && value !== "true") {
      throw new Error("Please accept the terms and conditions");
    }
    return true;
  }),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(422)
        .json({ errors: errors.array().map((err) => err.msg) });
    }

    const { name, email, password, userType } = req.body;
    const user = new User(name, email, password, userType);

    user
      .save()
      .then(() => res.status(201).json({ success: true }))
      .catch((err) => next(err));
  },
];
