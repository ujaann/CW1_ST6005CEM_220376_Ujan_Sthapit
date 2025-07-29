const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUser } = require("./controllers/user_controller");
const { authenticateToken } = require("./utils/utilities");



router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/get-user",authenticateToken ,getUser);

module.exports = router;