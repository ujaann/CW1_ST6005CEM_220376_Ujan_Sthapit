const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUser, refresh, logout, verifyOtp, resendOtp } = require("./controllers/user_controller");
const { authenticateToken } = require("./utils/auth_middleware");



router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/get-user", authenticateToken, getUser);
router.post('/refresh-token', refresh);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/logout', logout);


module.exports = router;