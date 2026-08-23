const express = require("express");
const authRouter = express.Router();

const { getMe, postlogin, postlogout, postsignup } = require("../controller/auth_con.js");

authRouter.get("/auth/me", getMe);
authRouter.post("/auth/login", postlogin);
authRouter.post("/auth/logout", postlogout);
authRouter.post("/auth/signup", postsignup);

module.exports = authRouter;
