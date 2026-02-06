const express = require("express");
const {
  getAllExpense,
  addExpense,
  updateExpense,
  deleteExpense,
  
} = require("../model/expense");

const { success200, notfound404, created201 ,badRequest} = require("../utils/response");

const router = express.Router();

//GET METHOD - - Retrieve all expenses
router.get("/", async (req, res) => {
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
router.post("/", async (req, res, next) => {
  try {
    if (!req.body) {
      return res.status(400).json(badRequest());
    }
    await addExpense(req.body);
    res.status(201).json(created201(req.body));
  } catch (err) {
    console.log(err);
    next(err);
  }
});

//PUT METHOD -- Update an existing expense by ID.
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    if (!data) {
      return res.status(400).json(badRequest());
    }
    const expense = await updateExpense(id, data);
    if (expense) {
      res
        .status(200)
        .json(success200("Resource updated successfully.", req.body));
    } else {
      res.status(404).json(notfound404());
    }
  } catch (err) {
    next(err);
  }
});

//DELETE METHOD -- delete an existing expense by ID.
router.delete("/:id", async (req, res) => {
  try {
    let id = Number(req.params.id);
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
