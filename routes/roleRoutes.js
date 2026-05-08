const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Blog = require("../models/Blog");
const passport = require("passport");
const { isAdmin, isAuthenticated } = require("../middleware/auth");

// Dashboard

router.get("/dashboard", isAuthenticated, async (req, res) => {
  console.log(req.user);
  const blogs = await Blog.find() // or filtered if needed
    .populate("author", "firstName");
  res.render("dashboard", { blogs });
});

// Login route
router.get("/login", (req, res) => {
  res.render("login");
  // res.redirect("/dashboard");
});
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
  }),
  (req, res) => {
    res.redirect("/dashboard");
  },
);

// The blog
router.get("/blogs", isAuthenticated, (req, res) => {
  res.render("editor");
});
router.post("/addblog", isAuthenticated, async (req, res) => {
  try {
    const { title, description } = req.body;

    const newBlog = new Blog({
      title,
      description,
      author: req.user._id,
    });

    console.log(newBlog);

    await newBlog.save();

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.render("editor");
  }
});

// Registration form
router.get("/register", (req, res) => {
  res.render("registration");
});
router.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, phonenumber, role, password } =
      req.body;
    // Check if user already exists
    let existingUser = await User.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      return res.render("registration", {
        error: "Email is already registered",
      });
    }
    // Create a new email
    const newUser = new User({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phonenumber,
      role,
    });
    console.log(newUser);
    await User.register(newUser, password, (error) => {
      if (error) {
        return res.render("registration", { error: error.message });
      }
      res.redirect("/login");
    });

    // await newUser.save();
  } catch (error) {
    console.error(error);
    res.render("registration");
  }
});

//Log out route
router.get("/", (req, res) => {
  res.render("index");
});

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

// Delete route
router.post("/blogs/delete/:id", isAdmin, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
  }
});

//Approval route

router.post("/blogs/approval/:id", isAdmin, async (req, res) => {
  try {
    await Blog.findByIdAndUpdate(req.params.id, {
      approveStatus: "approve",
    });
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
  }
});
// Reject route
router.post("/blogs/reject/:id", isAdmin, async (req, res) => {
  try {
    await Blog.findByIdAndUpdate(req.params.id, {
      approveStatus: "reject",
    });

    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
  }
});

module.exports = router;
