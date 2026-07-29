const { check, validationResult } = require("express-validator");
const User = require("../models/user");


exports.getlogin = (req, res, next) => {
  res.render("auth/login", { errors: [], user: req.user });
};

exports.getsignup = (req,res,next) => {
  res.render("auth/signup", {
    isLoggedIn: false,
    errors: [],
    oldInput: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      userType: "",
      terms: false,
    },
    user: req.user,
  });
};

exports.postlogin = (req, res, next) => {
  const { email, password } = req.body;

  User.findByEmail(email)
    .then(([rows]) => {
      const user = rows[0];


      if (!user) {
        return res.status(422).render("auth/login", {
          errors: ["User does not exist"],
          user: req.user,
        });
      }

      // Compare passwords here
      if (user.password !== password) {
        return res.status(422).render("auth/login", {
          errors: ["Incorrect password"],
          user: req.user,
        });
      }

      req.session.isLoggedIn = true;
      req.session.user = user;

      req.session.save((err) => {
        if (err) {
          console.log(err);
          return res.status(500).send("Unable to create login session");
        }
        res.redirect("/");
      });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send("Internal Server Error");
    });
};

exports.postlogout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      console.log(err);
      return res.redirect("/");
    }
    res.redirect("/",);
  });
};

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

  check("terms")
    .custom((value) => {
      if (value !== "on") {
        throw new Error("Please accept the terms and conditions");
      }
      return true;
    }),

  (req, res, next) => {
    const { name, email, password, confirmPassword, userType, terms } = req.body;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(422).render("auth/signup", {
        isLoggedIn: false,
        errors: errors.array().map((err) => err.msg),
        oldInput: {
          name,
          email,
          password,
          confirmPassword,
          userType,
          terms: !!terms,
        },
        user: req.user,
      });
    }
    const user = new User(name, email, password, userType);
    user.save()
      .then(() => {
        res.redirect("/login");
      })
      .catch((err) => next(err));
   
  },
];

