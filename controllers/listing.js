const Listing = require("../models/listining");
const maptilerClient = require("../utils/maptiler.js");

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews", populate : {path : "author"}}).populate("owner");
    if (!listing) {
      req.flash("error", "Listing you requested for doesn't exists.");
      return res.redirect("/listings");
    }
    const coordinates = listing.geometry.coordinates;
    res.render("listing/show.ejs", { list : listing ,coordinates});
    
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
    let response = await maptilerClient.geocoding.forward(
    req.body.listing.location,
    { limit: 1 }
  );

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url,filename};
    newListing.geometry = response.features[0].geometry;
    await newListing.save();
    req.flash("success", "new listing is add successfully!!!");
    res.redirect("/listings");
}

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id);
    console.log(list);
    let originalImageUrl = list.image.url.replace("/upload", "/upload/w_300");

    res.render("listing/edit.ejs", { list, originalImageUrl });
}

module.exports.updatelisting = async (req, res) => {
    let { id } = req.params;
    let listing =   await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(req.file) {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url,filename};
        await listing.save();
    }
  
   
    req.flash("success", "Updataed successfully!!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req, res) => {
    let deleteListins = await Listing.findByIdAndDelete(req.params.id);
    req.flash("success", "listing deleted successfully!!!");
    res.redirect("/listings");
}

