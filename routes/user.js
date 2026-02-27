const express = require("express");
const wrapAsync = require("../middleware/wrapAsync");
const router = express.Router();
const User = require("../models/User");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware/middlewaare");
const userController = require("../controllers/users");

// ================= Signup =================

router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

// ================= Login=================

router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );
// ================= logput =================

router.get("/logout", userController.logout);

module.exports = router;
