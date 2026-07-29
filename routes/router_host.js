const express = require("express")
const hostRouter = express.Router()
const path = require("path")
const rootdir = require("../utils/path_util.js")

// #controller
const {getAddHome}=require("../controller/host_con.js")
const { postAddHome } = require("../controller/host_con.js")
const { hostHome } = require("../controller/host_con.js")
const { getEditHome } = require("../controller/host_con.js")
const { postEditHome } = require("../controller/host_con.js")
const {postDeleteHome}=require("../controller/host_con.js")


hostRouter.get("/add-home", getAddHome);
hostRouter.get("/Host-home", hostHome);
hostRouter.post("/add-home", postAddHome);
hostRouter.get("/edit-home/:homeId", getEditHome);
hostRouter.post("/edit-home", postEditHome);
hostRouter.post("/delete-home/:homeId", postDeleteHome);

exports.hostRouter = hostRouter
