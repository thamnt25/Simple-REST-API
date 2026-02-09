const { body, param } = require("express-validator");
const validate = require("./validate");

const validateId = validate([
  param("id")
    .exists()
    .withMessage("id is required")
    .isInt()
    .withMessage("id must be an integer")
    .toInt(),
]);

//Check validate user for post method
const validateUserPost = validate([
  body()
    .exists()
    .isObject()
    .custom(({ req }) => {
      if (Object.keys(req.body).length === 0) {
        throw new Error("Request body cannot be empty.");
      }
      return true;
    }),
  body("username").exists().notEmpty().withMessage("username is required"),
  body("email").exists().isEmail().withMessage("email is invalid"),
  body("id")
    .exists()
    .custom((id) => typeof id === "number" && Number.isInteger(id))
    .withMessage("id must be an integer"),
]);

//Check validate user for put  method
const validateUserPut = validate([
  body()
    .exists()
    .isObject()
    .custom(({ req }) => {
      if (Object.keys(req.body).length === 0) {
        throw new Error("Request body cannot be empty.");
      }
      return true;
    }),
  body("username").optional().notEmpty(),
  body("email").optional().isEmail(),
  param("id")
    .exists()
    .withMessage("id is required")
    .isInt()
    .withMessage("id must be an integer")
    .toInt(),
]);

module.exports = { validateId, validateUserPut, validateUserPost };
