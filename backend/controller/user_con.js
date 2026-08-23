const Home = require("../models/home");
const Fav = require("../models/fav.js");

// GET /api/homes — all homes
exports.homePage = (req, res, next) => {
  Home.fetchAll()
    .then(([homes]) => res.json({ homes }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// GET /api/homes-list — same data, separate endpoint for "Homes" page
exports.homes = (req, res, next) => {
  Home.fetchAll()
    .then(([homes]) => res.json({ homes }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// GET /api/booking
exports.booking = (req, res, next) => {
  Home.fetchAll()
    .then(([homes]) => res.json({ homes }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// GET /api/favourites
exports.getfavourites = (req, res, next) => {
  Fav.getfav((favIds) => {
    Home.fetchAll()
      .then(([allHomes]) => {
        const favHomes = allHomes.filter((home) =>
          favIds.includes(String(home.id))
        );
        res.json({ favHomes });
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
      });
  });
};

// POST /api/favourites
exports.postfavourites = (req, res, next) => {
  const { Id } = req.body;
  Fav.addTofav(Id, (error) => {
    if (error && error !== "Already included") {
      console.error("error", error);
      return res.status(500).json({ error: "Failed to add favourite" });
    }
    res.json({ success: true });
  });
};

// GET /api/homes/:homeId
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;

  Home.findById(homeId)
    .then(([homes]) => {
      const home = homes[0];
      if (!home) {
        return res.status(404).json({ error: "Home not found" });
      }
      res.json({ home });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// DELETE /api/favourites/:homeId  (also supports GET for backwards compat)
exports.deletefav = (req, res, next) => {
  const homeId = req.params.homeId;
  Fav.deletefav(homeId, (error) => {
    if (error) {
      console.error("Error deleting favourite:", error);
      return res.status(500).json({ error: "Failed to remove favourite" });
    }
    res.json({ success: true });
  });
};
