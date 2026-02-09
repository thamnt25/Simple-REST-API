const { db } = require("../config/firebase");

const dbCollection = db.collection("expenses");

//Add new expense into firestore
const addExpense = async (expense) => {
  try {
    const res = await dbCollection.add(expense);
    return expense;
  } catch (err) {
    err.statusCode = 500;
    throw err;
  }
};

//get all expense from firestore
const getAllExpense = async () => {
  try {
    const expenses = await dbCollection.get();
    return expenses;
  } catch (error) {
    err.statusCode = 500;
    throw err;
  }
};

const updateExpense = async (id, data) => {
  try {
    //Find expense by id
    const snapshot = await dbCollection.where("id", "==", id).get();
    if (snapshot.empty) {
      console.log("No matching documents.");
      return null;
    }
    snapshot.forEach(async (doc) => {
      const docRef = dbCollection.doc(doc.id);
      await docRef.update(data);
    });
    return data;
  } catch (err) {
    err.statusCode = 500;
    throw err;
  }
};

const deleteExpense = async (id) => {
  try {
    //Find expense by id
    const snapshot = await dbCollection.where("id", "==", id).get();
    if (snapshot.empty) {
      console.log("No matching documents.");
      return null;
    }
    snapshot.forEach(async (doc) => {
      await dbCollection.doc(doc.id).delete();
    });
    return id;
  } catch (error) {
    err.statusCode = 500;
    throw err;
  }
};

const isExistId = async (id) => {
  const snapshot = await dbCollection.where("id", "==", id).get();
  if (snapshot.empty) {
    console.log("No matching documents.");
    return false;
  }
  return true;
};

module.exports = {
  getAllExpense,
  addExpense,
  updateExpense,
  deleteExpense,
  isExistId
};
