const Home = require("../models/home");

// GET /api/host/homes
exports.hostHome = (req, res, next) => {
  Home.fetchAll()
    .then(([homes]) => res.json({ homes }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};

// GET /api/host/edit-home/:homeId
exports.getEditHome = (req, res, next) => {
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

// POST /api/host/add-home
exports.postAddHome = (req, res, next) => {
  const { house_name, price, location, rating, photoUrl } = req.body;
  const home = new Home(house_name, price, location, rating, photoUrl);

  home
    .save()
    .then(() => res.status(201).json({ success: true }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Failed to add home" });
    });
};

// POST /api/host/edit-home
exports.postEditHome = (req, res, next) => {
  const { house_name, price, location, rating, photoUrl, id } = req.body;
  const home = new Home(house_name, price, location, rating, photoUrl);
  home.id = id;

  home
    .save()
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Failed to update home" });
    });
};

// DELETE /api/host/delete-home/:homeId
exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;

  Home.deleteById(homeId)
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error while deleting:", err);
      res.status(500).json({ error: "Internal Server Error" });
    });
};
