const Listing = require("../models/listining");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id; //  ASSOCIATE REVIEW WITH USER
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    await listing.populate("reviews");
    req.flash("success", "review post successfully!!!");

    res.redirect(`/listings/${id}`);
}

module.exports.deleteReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "review deleted successfully!!!");

    res.redirect(`/listings/${id}`);
}