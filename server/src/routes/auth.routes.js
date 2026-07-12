const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/auth");

const {
    signup,
    login,
    logout,
    refreshAccessToken,
    me
} = require("../controllers/auth.controller");

const { signupValidation } = require("../validation/auth.validation");
const validate = require("../middleware/validate");
const { loginValidation } = require("../validation/auth.validation");
router.post(
    "/signup",
    signupValidation,
    validate,
    signup
);
router.post("/login", loginValidation, validate, login);
router.post("/logout", logout);
router.get("/me", authMiddleware, me);
router.post("/refresh", refreshAccessToken);


module.exports = router;
