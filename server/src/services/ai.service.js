const AppError = require("../utils/AppError");

const generateQuestions = async ({ role, difficulty, count }) => {
    const response = await fetch(`${process.env.AI_SERVICE_URL}/generate-questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, difficulty, count })
    });

    if (!response.ok) {
        throw new AppError("AI service failed to generate questions", 502);
    }

    const data = await response.json();
    return data.questions;
};
const evaluateAnswer = async ({ role, question, answer }) => {
    const response = await fetch(`${process.env.AI_SERVICE_URL}/evaluate-answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, question, answer })
    });

    if (!response.ok) {
        throw new AppError("AI service failed to evaluate answer", 502);
    }

    const data = await response.json();
    return data.evaluation;
};

module.exports = { generateQuestions, evaluateAnswer };

