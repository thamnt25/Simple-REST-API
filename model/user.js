const { db } = require("../config/firebase");
const dbCollection = db.collection("users");

//Add new user into firestore
const addUser = async (user) => {
  try {
    const res = await dbCollection.add(user);
    return user;
  } catch (err) {
    err.statusCode = 500;
    throw err;
  }
};

//get all user from firestore
const getAllUser = async () => {
  try {
    const users = await dbCollection.get();
    return users;
  } catch (error) {
    err.statusCode = 500;
    throw err;
  }
};

const updateUser = async (id, data) => {
  try {
    //Find user by userId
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

const deleteUser = async (id) => {
  try {
    //Find user by userId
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

//this function uses for checking exsit email for a new user
const isExistEmail = async (email) => {
  const snapshot = await dbCollection
    .where("email", "==", email)
    .limit(1)
    .get();
  return !snapshot.empty;
};

//This function uses for checking exist email for updating the current data
const isExistEmailById = async (email, id) => {
    const snapshot = await dbCollection
    .where("email", "==", email).where('id', '!=', id)
    .limit(1)
    .get();
  return !snapshot.empty;
}

const isExistId = async (id) => {
  const snapshot = await dbCollection.where("id", "==", id).limit(1).get();
  return !snapshot.empty;
};

module.exports = {
  getAllUser,
  addUser,
  updateUser,
  deleteUser,
  isExistEmail,
  isExistId,
  isExistEmailById
};
