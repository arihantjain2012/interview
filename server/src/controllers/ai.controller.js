const aiService = require("../services/ai.service");

const generateQuestions = async (req, res) => {
    const { role, difficulty, count } = req.body;

    const questions = await aiService.generateQuestions({ role, difficulty, count });

    res.status(200).json({
        success: true,
        data: { questions }
    });
};
const evaluateAnswer = async (req, res) => {
    const { role, question, answer } = req.body;

    const evaluation = await aiService.evaluateAnswer({ role, question, answer });

    res.status(200).json({
        success: true,
        data: { evaluation }
    });
};

module.exports = { generateQuestions, evaluateAnswer };


