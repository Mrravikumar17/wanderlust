const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../middleware/wrapAsync.js");
const Listing = require("../models/listining.js");
const Review = require("../models/review.js"); // ✅ ADD THIS
const { validateReview, isLoggedIn, isReviewOwner } = require("../middleware/middlewaare.js");
const reviewController = require("../controllers/reviews.js");

// ===============create review post route=================

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview),
);

//delete route

router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewOwner,
  wrapAsync(reviewController.deleteReview),
);

module.exports = router;
