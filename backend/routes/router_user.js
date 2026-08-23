const express = require("express");
const userRouter = express.Router();

const {
  homePage,
  homes,
  booking,
  getHomeDetails,
  getfavourites,
  postfavourites,
  deletefav,
} = require("../controller/user_con.js");

userRouter.get("/homes", homePage);
userRouter.get("/homes-list", homes);
userRouter.get("/booking", booking);
userRouter.get("/favourites", getfavourites);
userRouter.post("/favourites", postfavourites);
userRouter.get("/homes/:homeId", getHomeDetails);
userRouter.delete("/favourites/:homeId", deletefav);

module.exports = userRouter;
