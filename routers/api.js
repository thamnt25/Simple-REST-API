const express = require("express");
const userRounter = require("./user");
const incomeRounter = require("./income");
const expenseRounter = require("./expense");

const router = express.Router();

//A brief description of the REST API and Available Endpoints
router.get("/", (req, res) => {
  res.status(200).json({
    name: "Node.js + Firestore REST API",
    version: "1.0.0",
    description:
      "REST API built with Express that performs CRUD operations and stores data in Firebase Firestore.",
    endpoints: [
      {
        users: {
          GET: "GET /users - Retrieve all users.",
          POST: "POST /users - Add a new user.",
          PUT: "PUT /users/:id - Update an existing user by ID.",
          DELETE: "DELETE /users/:id - Delete a user by ID.",
        },
         expense: {
          GET: "GET /expenses - Retrieve all expenses.",
          POST: "POST /expenses - Add a new expense.",
          PUT: "PUT /expenses/:id - Update an existing expense by ID.",
          DELETE: "DELETE /expenses/:id - Delete an expense by ID.",
        },
         income: {
          GET: "GET /income - Retrieve all income.",
          POST: "POST /income - Add a new income.",
          PUT: "PUT /income/:id - Update an existing income by ID.",
          DELETE: "DELETE /income/:id - Delete an income by ID.",
        },
      },
    ],
    timestamp: new Date().toISOString(),
  });
});

router.use("/users", userRounter);
router.use("/income", incomeRounter);
router.use("/expenses", expenseRounter);

module.exports = router;
