const express = require('express');
const app = express();
const cookieParser = require("cookie-parser");
const session =  require("express-session");
const flash = require("connect-flash");
const path = require("path");


app.use(cookieParser("mysecretcode"));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const sessionOption = {
    secret : "mysecretcode",
    resave: false,
   saveUninitialized: true,
};
app.use(session(sessionOption));
app.use(flash());
app.use((req, res , next) =>{
     res.locals.message = req.flash("success");
     res.locals.error = req.flash("error");
    next();
});




app.get("/register" , (req, res) =>{
    let {name = "anonymus", state = "Bihar"} = req.query;
    if(name === "anonymus") {
        req.flash("error" , "user not registred");
    }else {
    req.flash("success" , "registeration successfully!!!!!!!!");
    }
    req.session.name = name;
    req.session.state = state;
    res.redirect('/hello')
});


app.get("/hello" ,(req, res) =>{
   let state = req.session.state;
   let name = req.session.name
   res.render('page.ejs',{name,state});
})

// app.get("/login", (req, res) => {
//     req.session.user = "Ravi"
//   res.send("Logged In");
// });

// app.get("/profile", (req, res) => {
//   if (req.session.user) {
//     res.send("Welcome " + req.session.user);
//   } else {
//     res.send("Please login");
//   }
// });


// app.get("/sessioncount" , (req,res) =>{
//     let x =     req.session.count++;

//     if(x){
//         x++;
//     }else {
//         x =1
//     }
//     res.send(`count is ${x}`);
// })

// app.get("/setcookies", (req, res) => {
//     res.cookie("name", "ravi");
//     res.cookie("madeIn", "India");
//     res.send("Cookies have been set");
// });


//signed cookies
// app.get("/signedcookies", (req, res) => {
//   res.cookie("name", "Ravi", { signed: true });
//   res.send("Signed Cookie Set");
// });
// varify
// app.get("/varify", (req, res) => {
//   console.log(req.signedCookies);
//   res.send(req.signedCookies);
// });
// app.get("/getcookies" , (req, res) =>{
//     console.dir(req.cookies);
//     res.send("Got the cookies");
// });

// app.get("/getcookies" , (req, res) =>{
//     let {name = "anonymouse"} =  req.cookies;
//     res.send(`Hi , ${name}`);
// });




app.listen(3000, () => {
    console.log("Server is running on port 3000");
});