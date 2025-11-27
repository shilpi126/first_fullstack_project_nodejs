const express = require("express");
const { addUserData, getUserData, deleteUserData } = require("../controllers/userController");
const router = express.Router();



router.post("/add", addUserData );
router.get("/get_data", getUserData);
router.delete("/delete/:id", deleteUserData);


module.exports = router;