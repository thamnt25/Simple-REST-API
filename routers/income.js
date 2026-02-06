const express = require("express");
const {
  getAllIncome,
  addIncome,
  updateIncome,
  deleteIncome,
} = require("../model/income");

const { success200, notfound404, created201, badRequest } = require("../utils/response");

const router = express.Router();

//GET METHOD - - Retrieve all incomes
router.get("/", async (req, res) => {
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
router.post("/", async (req, res, next) => {
  try {
    if (!req.body) {
      return res.status(400).json(badRequest());
    }
    await addIncome(req.body);
    res.status(201).json(created201(req.body));
  } catch (err) {
    console.log(err);
    next(err);
  }
});

//PUT METHOD -- Update an existing income by ID.
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    if (!data) {
      return res.status(400).json(badRequest());
    }
    const income = await updateIncome(id, data);
    if (income) {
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

//DELETE METHOD -- delete an existing income by ID.
router.delete("/:id", async (req, res) => {
  try {
    let id = Number(req.params.id);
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
