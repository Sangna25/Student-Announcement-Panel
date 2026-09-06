require("dotenv").config();

const express = require("express");
const app = express();
const passport= require("passport");
const session = require("express-session");
const cors= require("cors");
const pgSession = require("connect-pg-simple")(session);
const pool = require("./db/pool");
const { getUserById, getUserByUsername } = require("./db/queries");
const initializePassport = require("./config/passport");


initializePassport(passport, getUserByUsername, getUserById)

app.use(cors({
     origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({extended :false}));

app.use(
  session({store: new pgSession({
      pool,
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

const indexRouter = require('./routes/indexRouter');
const authRouter = require('./routes/authRouter');
const placementRouter = require("./routes/placementRouter");
const updateRouter = require("./routes/updateRouter");
const adminRouter = require('./routes/adminRouter')


app.use("/",indexRouter);
app.use("/auth",authRouter);
app.use('/placements',placementRouter);
app.use("/updates",updateRouter);
app.use('/admin', adminRouter);

app.listen(8080, ()=>{
  console.log("Server running on port 8080")
})