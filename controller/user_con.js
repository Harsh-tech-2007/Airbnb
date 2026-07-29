const Home = require("../models/home");
const fav = require("../models/fav.js");
const { register } = require("module");


exports.homePage = (req, res, next) => {
  Home.fetchAll()
    .then(([registerhome]) => {
      res.render("home", {
        registerhome: registerhome,
        currentPage: "home",
        isLoggedIn: req.isLoggedIn,
        user: req.user,
      });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send("Internal Server Error");
    });
};
exports.homes = (req, res, next) => {
  Home.fetchAll().then(([registerhome]) => {
    res.render("home-list", {
      registerhome: registerhome,
      currentPage: "home-list",
      isLoggedIn: req.isLoggedIn,
      user: req.user,
    });
  });
};
exports.booking = (req, res, next) => {
  Home.fetchAll().then(([registerhome]) => {
    res.render("booking", {
      registerhome: registerhome,
      currentPage: "booking",
      isLoggedIn: req.isLoggedIn,
      user: req.user,
    });
  });
};
exports.getfavourites = (req, res, next) => {
  fav.getfav((fav) => {
    Home.fetchAll().then(([registerhome]) => {
      const favHome = registerhome.filter((home) =>
        fav.includes(String(home.id)),
      );
      res.render("fav", {
        favHome: favHome,
        currentPage: "favourites",
        isLoggedIn: req.isLoggedIn,
        user: req.user,
      });
    });
  });
};
exports.postfavourites = (req, res, next) => {
  console.log(req.body);
  fav.addTofav(req.body.Id, (error) => {
    if (error) {
      console.log("error", error);
    }
    res.redirect("/favourites");
  });
};
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;

  Home.findById(homeId)
    .then(([homes]) => {
      const home = homes[0];

      if (!home) {
        return res.redirect("/homes");
      }

      res.render("details", {
        home: home,
        currentPage: "home-list",
        isLoggedIn: req.isLoggedIn,
        user: req.user,
      });
    })
    .catch(err => {
      console.error(err);
      res.status(500).send("Internal Server Error");
    });
};

exports.deletefav = (req, res, next) => {
  const homeId = req.params.homeId;
  fav.deletefav(homeId, (error) => {
    if (error) {
      console.log("Error deleting favourite:", error);
    }
    res.redirect("/favourites");
  });
}
