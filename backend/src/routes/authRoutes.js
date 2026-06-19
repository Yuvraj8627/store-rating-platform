const express = require("express");
const router = express.Router();

const authController = require(
  "../controllers/authController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const validationMiddleware = require(
  "../middleware/validationMiddleware"
);

const {
  registerValidation,
  loginValidation,
} = require(
  "../validators/authValidator"
);


router.post(
  "/register",
  registerValidation,
  validationMiddleware,
  authController.register
);


router.post(
  "/login",
  loginValidation,
  validationMiddleware,
  authController.login
);


router.put(
  "/update-password",
  authMiddleware,
  authController.updatePassword
);

module.exports = router;