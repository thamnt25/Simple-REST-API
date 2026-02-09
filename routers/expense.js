const express = require("express");
const {
  validateExpensePost,
  validateId,
  validateExpensePut,
} = require("../validators/expense");

const {
  getAllExpense,
  addExpense,
  updateExpense,
  deleteExpense,
  isExistId,
} = require("../model/expense");

const {
  success200,
  notfound404,
  created201,
  badRequest,
} = require("../utils/response");

const router = express.Router();

//GET METHOD - - Retrieve all expenses
router.get("/", async (req, res, next) => {
  try {
    const snapshot = await getAllExpense();
    const expenses = snapshot.docs.map((doc) => ({
      ...doc.data(),
    }));
    res.status(200).json(success200("Data retrieved successfully", expenses));
  } catch (err) {
    next(err);
  }
});

//POST METHOD -- Add a new expense.
router.post("/", validateExpensePost, async (req, res, next) => {
  try {
    let reqBody = req.body;
    if (!reqBody || (await isExistId(reqBody.id))) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id.",
          ),
        );
    }

    await addExpense(reqBody);
    res.status(201).json(created201(reqBody));
  } catch (err) {
    console.log(err);
    next(err);
  }
});

//PUT METHOD -- Update an existing expense by ID.
router.put("/:id", validateExpensePut, async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (!data || (data.id && id !== data.id)) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id.",
          ),
        );
    }

    const expense = await updateExpense(id, data);
    if (expense) {
      res.status(200).json(success200("Resource updated successfully.", data));
    } else {
      res.status(404).json(notfound404());
    }
  } catch (err) {
    next(err);
  }
});

//DELETE METHOD -- delete an existing expense by ID.
router.delete("/:id", validateId, async (req, res, next) => {
  try {
    let id = req.params.id;
    id = await deleteExpense(id);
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
