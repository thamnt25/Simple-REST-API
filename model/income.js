const { db } = require("../config/firebase");
const dbCollection = db.collection("income");

//Add new income into firestore
const addIncome = async (income) => {
  try {
    const res = await dbCollection.add(income);
    return income;
  } catch (err) {
    err.statusCode = 500;
    throw err;
  }
};

//get all income from firestore
const getAllIncome = async () => {
  try {
    const incomes = await dbCollection.get();
    return incomes;
  } catch (error) {
    err.statusCode = 500;
    throw err;
  }
};

const updateIncome = async (id, data) => {
  try {
    //Find income by id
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

const deleteIncome = async (id) => {
  try {
    //Find income by id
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
  getAllIncome,
  addIncome,
  updateIncome,
  deleteIncome,
  isExistId
};
