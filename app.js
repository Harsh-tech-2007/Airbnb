const express = require("express");
const body = require("body-parser");
const path = require("path")
const session = require('express-session');
const MySQLStore = require("express-mysql-session")(session);
const userRouter = require("./routes/router_user.js");
const authRouter = require("./routes/router_auth.js");
const { hostRouter } = require("./routes/router_host.js");
const rootdir = require("./utils/path_util.js")
const db =require("./utils/database_util.js")
const {error}=require("./controller/error.js");
const app = express();
app.set("view engine", 'ejs')
app.set('views', 'views')


const sessionStore = new MySQLStore({
  host: "localhost",
  user: "root",
  password: "12345678",
  database: "airbnb",
});

app.use(
  session({
    secret: "Airbnb",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
  })
)
app.use((req, res, next) => {
  req.isLoggedIn = req.session.isLoggedIn || false;
  req.user = req.session.user || null;
  res.locals.isLoggedIn = req.isLoggedIn;
  res.locals.user = req.user;
    next();
})
// Static files FIRST (before routes)
app.use(express.static(path.join(rootdir,"public")))

// Then body parser
app.use(body.urlencoded({ extended: true }));



// Then routes
app.use(authRouter) 
app.use(userRouter)
app.use("/host", (req, res, next) => {
    if (req.isLoggedIn) {
        console.log("app",req.isLoggedIn)
        next();
    }
    else
     {
        return res.redirect("/login")
    }
    
})
app.use("/host", hostRouter)


// Then 404
app.use(error);



const PORT = 3000;
app.listen(PORT, () => { 
    console.log(`Server running on http://localhost:${PORT}`); 
});