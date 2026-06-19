const express = require("express");
const router = express.Router();

const adminController = require(
  "../controllers/adminController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const roleMiddleware = require(
  "../middleware/roleMiddleware"
);


router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getDashboard
);


router.post(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.createUser
);


router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getUsers
);


router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getUserDetails
);


router.post(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.createStore
);


router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getStores
);

module.exports = router;