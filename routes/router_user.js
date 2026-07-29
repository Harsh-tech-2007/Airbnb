const express = require("express")
const userRouter = express.Router()


const { homePage, getHomeDetails } = require("../controller/user_con.js")
const { homes } = require("../controller/user_con.js")
const { booking } = require("../controller/user_con.js")
const { getfavourites } = require("../controller/user_con.js")
const { postfavourites } = require("../controller/user_con.js")
const { deletefav } = require("../controller/user_con.js")


userRouter.get("/", homePage);
userRouter.get("/homes",homes);
userRouter.get("/booking",booking);
userRouter.get("/favourites", getfavourites);
userRouter.post("/favourites", postfavourites);
userRouter.get("/homes/:homeId", getHomeDetails);
userRouter.get("/homes/:homeId/delete",deletefav); 


module.exports = userRouter;