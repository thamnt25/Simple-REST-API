const { validationResult } = require("express-validator");
const { badRequest } = require("../utils/response");

const validate = (rules) => [
  ...rules,
  (req, res, next) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return res.status(400).json(badRequest(result.array()));
    }
    return next();
  },
];

module.exports = validate;
