const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");
const { generateQuestions ,evaluateAnswer} = require("../controllers/ai.controller");

router.post("/generate-questions", authMiddleware, generateQuestions);
router.post("/evaluate-answer", authMiddleware, evaluateAnswer);

module.exports = router;
