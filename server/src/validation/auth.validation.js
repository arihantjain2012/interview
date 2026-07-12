const { body } = require("express-validator");

const signupValidation = [
    body("name")
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Password must be minimum 8 characters")
];

const loginValidation = [
    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
];

module.exports = {
    signupValidation,
    loginValidation
};
