//  (API endpoints)
const express = require("express");
const { createUser, loginUser, getUsers, getUserById, updateUser, deleteUser } = require("../controllers/userController");
const router = express.Router();



//Test route
router.get("/test", (req, res) => {
  res.send("User route works!");
});

// CRUD routes
router.post("/signup", createUser);
router.post("/login", loginUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;