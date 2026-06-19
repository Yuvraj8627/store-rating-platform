const express = require("express");
const router = express.Router();

const ratingController = require(
  "../controllers/ratingController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const roleMiddleware = require(
  "../middleware/roleMiddleware"
);

router.post(
  "/submit",
  authMiddleware,
  roleMiddleware("USER"),
  ratingController.submitRating
);

router.put(
  "/update",
  authMiddleware,
  roleMiddleware("USER"),
  ratingController.submitRating
);

router.get(
  "/store/:storeId",
  authMiddleware,
  roleMiddleware(
    "ADMIN",
    "STORE_OWNER"
  ),
  ratingController.getStoreRatings
);

module.exports = router;