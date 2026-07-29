const path = require("path");
const rootdir = require("../utils/path_util.js");

const Home = require("../models/home");
const { register } = require("module");

exports.getAddHome = (req, res, next) => {
  // res.sendFile(path.join(rootdir, "views", "addhomeget.html"));
  res.render("addhomeget", {
    editing: false,
    isLoggedIn: req.isLoggedIn,
    user: req.user,
  });
};

exports.getEditHome = (req, res, next) => { 
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";

   Home.findById(homeId)
    .then(([homes]) => {
      const home = homes[0];
    if (!home) {
      console.log("home not found");
      return res.redirect("/host/Host-home");
    }
    res.render("addhomeget", { home: home, editing: editing ,isLoggedIn:req.isLoggedIn,user: req.user,});
  });
};

exports.hostHome = (req, res, next) => {
  Home.fetchAll().then(([registerhome]) => {
    res.render("host-home", {
      registerhome: registerhome,
      currentPage: "host-home",
      isLoggedIn: req.isLoggedIn,
      user: req.user,
    });
  });
};
exports.postAddHome = (req, res, next) => {
  const { house_name, price, location, rating, photoUrl } = req.body;
  const home = new Home(house_name, price, location, rating, photoUrl);
  home.save().then(() => {
    res.render("addhomepost",{isLoggedIn:req.isLoggedIn,user: req.user,});
  });
};

exports.postEditHome = (req, res, next) => {
  const { house_name, price, location, rating, photoUrl, id } = req.body;
  const home = new Home(house_name, price, location, rating, photoUrl);
  home.id = id;
  home.save().then(() => {
    // console.log("re")
    res.redirect("/host/Host-home");
  });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;

  Home.deleteById(homeId)
    .then(() => {
      res.redirect("/host/Host-home");
    })
    .catch(err => {
      console.error("Error while deleting:", err);
      res.status(500).send("Internal Server Error");
    });
};
