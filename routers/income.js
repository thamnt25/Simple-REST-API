const express = require("express");
const {
  validateId,
  validateIncomePost,
  validateIncomePut,
} = require("../validators/income");

const {
  getAllIncome,
  addIncome,
  updateIncome,
  deleteIncome,
  isExistId,
} = require("../model/income");

const {
  success200,
  notfound404,
  created201,
  badRequest,
} = require("../utils/response");

const router = express.Router();

//GET METHOD - - Retrieve all incomes
router.get("/", async (req, res, next) => {
  try {
    const snapshot = await getAllIncome();
    const incomes = snapshot.docs.map((doc) => ({
      ...doc.data(),
    }));
    res.status(200).json(success200("Data retrieved successfully", incomes));
  } catch (err) {
    next(err);
  }
});

//POST METHOD -- Add a new income.
router.post("/", validateIncomePost, async (req, res, next) => {
  try {
    const reqBody = req.body;
    if (await isExistId(reqBody.id)) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id.",
          ),
        );
    }

    await addIncome(reqBody);
    res.status(201).json(created201(reqBody));
  } catch (err) {
    console.log(err);
    next(err);
  }
});

//PUT METHOD -- Update an existing income by ID.
router.put("/:id", validateIncomePut, async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (data.id && id !== data.id) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id.",
          ),
        );
    }
    const income = await updateIncome(id, data);
    if (income) {
      res
        .status(200)
        .json(success200("Resource updated successfully.", data));
    } else {
      res.status(404).json(notfound404());
    }
  } catch (err) {
    next(err);
  }
});

//DELETE METHOD -- delete an existing income by ID.
router.delete("/:id", validateId, async (req, res, next) => {
  try {
    let id = req.params.id;
    id = await deleteIncome(id);
    if (id) {
      res.status(200).json(success200("Data has been deleted successfully"));
    } else {
      res.status(404).json(notfound404());
    }
  } catch (err) {
    next(err);
  }
});

module.exports = router;
