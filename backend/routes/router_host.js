const express = require("express");
const hostRouter = express.Router();

const {
  hostHome,
  getEditHome,
  postAddHome,
  postEditHome,
  postDeleteHome,
} = require("../controller/host_con.js");

hostRouter.get("/homes", hostHome);
hostRouter.post("/add-home", postAddHome);
hostRouter.get("/edit-home/:homeId", getEditHome);
hostRouter.post("/edit-home", postEditHome);
hostRouter.delete("/delete-home/:homeId", postDeleteHome);

exports.hostRouter = hostRouter;
