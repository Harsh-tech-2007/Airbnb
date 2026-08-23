const express = require("express");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const cors = require("cors");

const userRouter = require("./routes/router_user.js");
const authRouter = require("./routes/router_auth.js");
const { hostRouter } = require("./routes/router_host.js");
const { isLoggedIn } = require("./middleware/auth.js");
const { error } = require("./controller/error.js");

const app = express();

// ─── CORS ────────────────────────────────────────────────────────────────────
// Allow the React dev server (port 5173) and production build to send cookies
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true, // required for session cookies
  })
);

// ─── Body Parsers ─────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─── Session ─────────────────────────────────────────────────────────────────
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
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// ─── Attach session user to every request ────────────────────────────────────
app.use((req, res, next) => {
  req.isLoggedIn = req.session.isLoggedIn || false;
  req.user = req.session.user || null;
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api", authRouter);
app.use("/api", userRouter);
app.use("/api/host", isLoggedIn, hostRouter);

// ─── 404 / Error ─────────────────────────────────────────────────────────────
app.use(error);

// ─── Start ───────────────────────────────────────────────────────────────────
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
