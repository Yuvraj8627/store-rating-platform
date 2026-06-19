const { validationResult } = require("express-validator");

/**
 * Validation Middleware
 *
 * Handles validation errors from express-validator
 */

const validationMiddleware = (
  req,
  res,
  next
) => {
  try {
    const errors =
      validationResult(req);

    if (!errors.isEmpty()) {
      const formattedErrors =
        errors.array().map((error) => ({
          field: error.path,
          message: error.msg,
        }));

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formattedErrors,
      });
    }

    next();
  } catch (error) {
    console.error(
      "Validation Middleware Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports =
  validationMiddleware;