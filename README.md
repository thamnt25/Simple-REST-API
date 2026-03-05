# Simple REST API (Node.js + Express + Firebase Firestore)

A simple REST API built with **Node.js** and **Express**, using **Firebase Admin SDK (Firestore)** as the database.  
It supports CRUD operations for **Users**, **Expenses**, and **Income**, with consistent JSON responses and error handling.

---

## Features

- Express REST API with organized structure (config/model/routers/utils)
- Firestore database connection via Firebase Admin SDK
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
- nodemon (dev dependency)
- Express Validator

---

## Project Structure

```text
  app.js
  config/
    firebase.js
  model/
    user.js
    expense.js
    income.js
  routes/
    api.js
    user.js
    expense.js
    income.js
  utils/
    response.js
```
---

## Setup & Installation
- Clone and install dependencies (recreate the node_modules folder in a Node.js project )  \
	&emsp; &emsp; &emsp;`npm install`

- Create a Firebase project + Service Account

	- Create a Firebase project in the Firebase Console

	- Go to Project Settings → Service Accounts

	- Click Generate new private key

	- Copy `ServiceAccountKey.js` to the Node.js project, in `config/firebase.js` changes the  path to the `ServiceAccountKey.js`
	
## Running the Application
- Using VSCode terminal navigate to the project folder\
	&emsp; &emsp; &emsp; run `node .\app.js`
- The API will run at\
	&emsp; &emsp; &emsp; `http://localhost:3000`


### API Endpoints
- Root\
	&emsp; &emsp; **GET /** Returns a brief API description and list of available endpoints. 
- Users Endpoints

	- **GET** `/users` Retrieve all users.

	- **POST** `/users` Add a new user.\
   		body example
		```json
		{
		    "id": 1,
		            "name": "John Ramirez",
		            "username": "John",
		            "email": "John Ramirez@gmail.com",
		            "address": {
		                "street": "Panatella Drive",
		                "suite": "Apt. 556",
		                "city": "Calgary",
		                "zipcode": "T3I 3W2"
		            }
		}
		```

	- **PUT** `/users/:id` Update an existing user by ID.

	- **DELETE**  `/users/:id` Delete a user by ID.
- Expenses Endpoints

	- **GET** `/expenses` Retrieve all expenses.

	- **POST** `/expenses` Add a new expense.\
   		body example
		```json
		{
		  "id": 1,
		  "savings": {
		    "rrsp": 1000,
		    "investment_savings": 4000,
		    "long_term_savings": 5000,
		    "bonds": 200,
		    "others": 500
		  },
		  "payment_obligations": {
		    "credit_cards": 500,
		    "loan": 600,
		    "vehicle_lease": 200,
		    "line_of_credit": 1000
		  },
		  "insurance": {
		    "life_insurance": 400,
		    "health_insurance": 600,
		    "others": 300
		  },
		  "housing": {
		    "rent": 600,
		    "rent_insurance": 400,
		    "storage_and_parking": 500,
		    "utilities": 200,
		    "maintenance": 100
		  },
		  "utilities": {
		    "phone": 600,
		    "internet": 300,
		    "water": 400,
		    "heat": 100,
		    "electricity": 400,
		    "cable": 200,
		    "others": 150
		  },
		  "personal": {
		    "transportation": 50,
		    "clothing": 60,
		    "gifts_family": 40,
		    "personal_grooming": 100,
		    "dining_out": 300,
		    "hobbies": 200,
		    "others": 60
		  }
		}
		```

	- **PUT** `/expenses/:id` Update an existing expense by ID.

	- **DELETE**  `/expenses/:id` Delete an expense by ID.

- Income Endpoints

	- **GET** `/income` Retrieve all incomes.

	- **POST** `/income` Add a new income.\
   		body example
		```json
		{
		    "id": 1,
		    "interest": 120,
		    "support_payment": 40,
		    "others": 100,
		    "wages": 500,
		    "secondary_income": 1000
		}
		```

	- **PUT** `/income/:id` Update an existing income by ID.

	- **DELETE**  `/income/:id` Delete an income by ID.
## Testing the API
You can test endpoints using: **Postman**
