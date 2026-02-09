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

const validateExpensePost = validate([
  body().exists().isObject(),
  body("id")
    .exists()
    .custom((id) => typeof id === "number" && Number.isInteger(id))
    .withMessage("id must be an integer"),
]);



//Check validate ExpensePut for put  method
const validateExpensePut = validate([
  body()
    .exists()
    .isObject()
    .custom(({ req }) => {
      if (Object.keys(req.body).length === 0) {
        throw new Error("Request body cannot be empty.");
      }
      return true;
    }),

  param("id")
    .exists()
    .withMessage("id is required")
    .isInt()
    .withMessage("id must be an integer")
    .toInt(),
]);
module.exports = { validateExpensePost, validateId, validateExpensePut };
