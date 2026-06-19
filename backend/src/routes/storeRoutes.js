const express = require("express");
const router = express.Router();

const storeController = require(
  "../controllers/storeController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const roleMiddleware = require(
  "../middleware/roleMiddleware"
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("USER", "ADMIN"),
  storeController.getAllStores
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware(
    "USER",
    "ADMIN",
    "STORE_OWNER"
  ),
  storeController.getStoreById
);

router.get(
  "/owner/dashboard",
  authMiddleware,
  roleMiddleware("STORE_OWNER"),
  storeController.ownerDashboard
);

module.exports = router;