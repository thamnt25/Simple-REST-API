const express = require("express");
const {
  validateId,
  validateUserPut,
  validateUserPost,
} = require("../validators/user");

const {
  getAllUser,
  addUser,
  updateUser,
  deleteUser,
  isExistEmail,
  isExistId,
  isExistEmailById,
} = require("../model/user");

const {
  success200,
  notfound404,
  created201,
  badRequest,
} = require("../utils/response");

const router = express.Router();

//GET METHOD - - Retrieve all users
router.get("/", async (req, res) => {
  try {
    const snapshot = await getAllUser();
    const users = snapshot.docs.map((doc) => ({
      ...doc.data(),
    }));
    res.status(200).json(success200("Data retrieved successfully", users));
  } catch (err) {
    next(err);
  }
});

//POST METHOD -- Add a new user.
router.post("/", validateUserPost, async (req, res, next) => {
  try {
    const reqBody = req.body;
    //check userid or user email has existed in firestore or not
    const [emailExists, idExists] = await Promise.all([
      isExistEmail(reqBody.email),
      isExistId(reqBody.id),
    ]);
    if (emailExists || idExists) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id or email",
          ),
        );
    }

    await addUser(reqBody);
    res.status(201).json(created201(reqBody));
  } catch (err) {
    next(err);
  }
});

//PUT METHOD -- Update an existing user by ID.
router.put("/:id", validateUserPut, async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (
      (data.email && (await isExistEmailById(data.email, id))) ||
      (data.id && id !== data.id)
    ) {
      return res
        .status(400)
        .json(
          badRequest(
            "The server cannot process the request because it is invalid id or email",
          ),
        );
    }
    const user = await updateUser(id, data);
    if (user) {
      res.status(200).json(success200("Resource updated successfully.", data));
    } else {
      res.status(404).json(notfound404());
    }
  } catch (err) {
    next(err);
  }
});

//DELETE METHOD -- delete an existing user by ID.
router.delete("/:id", validateId, async (req, res, next) => {
  try {
    let id = req.params.id;
    id = await deleteUser(id);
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
