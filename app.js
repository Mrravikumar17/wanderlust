if(process.env.NODE_ENV != "production") {
   require("dotenv").config();
}

const express = require("express"); //express
const path = require("path"); //path
const mongoose = require("mongoose"); //database
const methodOveride = require("method-override"); //for put and patch req
const ejsMate = require("ejs-mate"); //boilerplates
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const flash =  require("connect-flash");
const app = express(); //express calling
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User =  require("./models/User.js");
const ExpressError = require("./middleware/ExpressError.js");
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);


// ================= DATABASE =================
// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const MONGO_URL = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("db successfully set");
  })
  .catch((err) => {
    console.error("Error connecting to database:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}
// ================= VIEW ENGINE =================

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);

// ================= BASIC MIDDLEWARE =================
app.use(express.urlencoded({ extended: true }));
app.use(methodOveride("_method"));
app.use(express.static(path.join(__dirname, "public")));


// ================= mongoStore session =================
const store = MongoStore.create({
  mongoUrl: MONGO_URL,
  crypto: {
    secret: process.env.SECRET_KEY,
  },
  touchAfter: 24 * 3600, 

});


store.on("error", ()=>{
  console.log("session store error");
})
// ================= SESSION =================
const sessionOption = {
    store,
    secret : process.env.SECRET_KEY,
    resave : false,
    saveUninitialized : true,
    cookie: {
      expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
      maxAge : 1000 *60 * 60 * 24 * 7,
      httpOnly : true,
    }
};
app.use(session(sessionOption));



// ================= FLASH =================
app.use(flash());

// ================= PASSPORT =================

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate())); 
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// ================= GLOBAL LOCALS =================
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});
// ================= ROUTES =================

app.use("/listings" ,listingRouter);
app.use("/listings/:id/reviews" ,reviewRouter);
app.use("/" , userRouter);


// ================= 404 =================

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});


// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "something went wrong" } = err;
  res.status(statusCode).render("listing/error.ejs", { err });
});

// ================= SERVER =================

let port = 8080;

app.listen(port, () => {
  console.log("run on port 8080");
});
