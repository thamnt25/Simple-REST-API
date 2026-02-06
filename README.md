# Simple REST API (Node.js + Express + Firebase Firestore)

A simple REST API built with **Node.js** and **Express**, using **Firebase Admin SDK (Firestore)** as the database.  
It supports CRUD operations for **Users**, **Expenses**, and **Income**, with consistent JSON responses and error handling.

---

## Features

- Express REST API with organized structure (routes/controllers/config/middleware)
- Firestore database connection via Firebase Admin SDK
- Environment variables managed securely with `.env`
- CRUD endpoints:
  - `/users`
  - `/expenses`
  - `/income`
- Consistent response structure for success and errors

---

## Tech Stack / Dependencies

- Node.js
- Express
- Firebase Admin SDK (Firestore)
- dotenv
- cors
- nodemon (dev dependency)

---

## Project Structure

```text
src/
  app.js
  server.js
  config/
    firebase.js
  controllers/
    users.controller.js
    expenses.controller.js
    income.controller.js
  routes/
    index.routes.js
    users.routes.js
    expenses.routes.js
    income.routes.js
  middleware/
    notFound.js
    errorHandler.js
  utils/
    response.js



Setup & Installation
1) Clone and install dependencies
npm install


2) Create a Firebase project + Service Account

	Create a Firebase project in the Firebase Console

	Go to Project Settings → Service Accounts

	Click Generate new private key

	Copy the credentials into your .env file (see next step)
	
	

Environment Variables

Create a file named .env in the project root:



Running the Application
Development (recommended)
npm run

The API will run at:

http://localhost:3000


API Endpoints
Root

GET /
Returns a brief API description and list of available endpoints.

Users Endpoints

GET /users
Retrieve all users.

POST /users
Add a new user.

Example body:

{
  "name": "John Doe",
  "email": "john@example.com"
}


PUT /users/:id
Update an existing user by ID.

Example body:

{
  "name": "Updated Name"
}


DELETE /users/:id
Delete a user by ID.

Expenses Endpoints

GET /expenses
Retrieve all expenses.

POST /expenses
Add a new expense.

Example body:

{
  "title": "Groceries",
  "amount": 45.5,
  "category": "Food"
}


PUT /expenses/:id
Update an existing expense by ID.

DELETE /expenses/:id
Delete an expense by ID.

Income Endpoints

GET /income
Retrieve all income.

POST /income
Add a new income.

Example body:

{
  "source": "Salary",
  "amount": 2500
}


PUT /income/:id
Update an existing income by ID.

DELETE /income/:id
Delete an income by ID.

Response Format
Success Response (example)
{
  "success": true,
  "message": "Users retrieved",
  "data": [
    {
      "id": "abc123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  ]
}

Error Response (example)
{
  "success": false,
  "message": "User not found for id: abc123"
}

Testing the API

You can test endpoints using:

Postman