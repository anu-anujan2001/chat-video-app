const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  onboard,
  checkAuth,
} = require("../controllers/auth.controller");

const {protectedRoute} = require("../middleware/auth.middleware");



const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post("/register",registerUser);

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
router.post("/login", loginUser);


// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Public
router.post("/logout", logoutUser);

router.post("/onboarding", protectedRoute, onboard);

router.get("/check-auth", protectedRoute, checkAuth);

module.exports = router;