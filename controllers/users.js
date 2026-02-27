const User = require("../models/User");



module.exports.renderSignupForm = (req, res) => {
  res.render("user/signup.ejs");
}

module.exports.signup = async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ email, username });
      const registredUser = await User.register(newUser, password);
      req.login(registredUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "Welcome to wanderlust!");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
  }

module.exports.renderLoginForm = (req, res) => {
  res.render("user/login.ejs");
}

module.exports.login =  async (req, res) => {
    req.flash("success", "Welcome back to wanderlust!!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
  })
  req.flash("success", "Logged you out successfully!!");
  res.redirect("/listings");
}