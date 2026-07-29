const express = require("express")
const authRouter = express.Router()

const {getlogin ,postlogin,postlogout,getsignup,postsignup} = require("../controller/auth_con.js")


authRouter.get("/login", getlogin);
authRouter.post("/login", postlogin);
authRouter.post("/logout", postlogout)
authRouter.get("/signup", getsignup)
authRouter.post("/signup",postsignup)



module.exports = authRouter;