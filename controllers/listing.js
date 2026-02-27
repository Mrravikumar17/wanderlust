const Listing = require("../models/listining");
const ExpressError = require("../middleware/ExpressError");

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews", populate : {path : "author"}}).populate("owner");
    if (!listing) {
      req.flash("error", "Listing you requested for doesn't exists.");
      return res.redirect("/listings");
    }
    res.render("listing/show.ejs", { list : listing });
    
}

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listing/index.ejs", { allListings });
}

module.exports.renderNewListingForm =  (req, res) => {
    res.render("listing/new.ejs");
}

module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url,filename};
    await newListing.save();
    req.flash("success", "new listing is add successfully!!!");
    res.redirect("/listings");
}

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id);
    console.log(list);
    res.render("listing/edit.ejs", { list });
}

module.exports.updatelisting = async (req, res) => {
    let { id } = req.params;
    if (!req.body.listing || !req.body) {
      throw new ExpressError(400, "Bad request");
      return;
    }

    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    req.flash("success", "Updataed successfully!!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req, res) => {
    let deleteListins = await Listing.findByIdAndDelete(req.params.id);
    req.flash("success", "listing deleted successfully!!!");
    res.redirect("/listings");
}

