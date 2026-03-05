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

//Check validate income for post method
const validateIncomePost = validate([
  body().exists().isObject(),
  body("id")
    .exists()
    .custom((id) => typeof id === "number" && Number.isInteger(id))
    .withMessage("id must be an integer"),
  body(["interest", "support_payment", "others", "wages", "secondary_income"])
    .exists()
    .isNumeric()
    .withMessage("income must be number"),
]);

//Check validate income for put  method
const validateIncomePut = validate([
  body()
    .exists()
    .isObject()
    .custom((value, { req }) => {
      if (Object.keys(req.body).length === 0) {
        throw new Error("Request body cannot be empty.");
      }
      return true;
    })
  ,
  body(["interest", "support_payment", "others", "wages", "secondary_income"])
    .optional()
    .isNumeric()
    .withMessage("income must be number"),

  param("id")
    .exists()
    .withMessage("id is required")
    .isInt()
    .withMessage("id must be an integer")
    .toInt(),
]);

module.exports = { validateId, validateIncomePost, validateIncomePut };
