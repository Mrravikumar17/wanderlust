const express = require("express");
const router = express.Router();
const wrapAsync = require("../middleware/wrapAsync.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({
  storage
});



const {
  isLoggedIn,
  isOwner,
  validateListing,
} = require("../middleware/middlewaare.js");
const listingController = require("../controllers/listing.js");

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
   isLoggedIn,
   validateListing,
   upload.single("listing[image]"),
   wrapAsync(listingController.createListing),
  );
  

router.get("/new", isLoggedIn, listingController.renderNewListingForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updatelisting),
  ).delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing),
  )


router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editListing),
);

module.exports = router;
