import request from "./client";

export const generateQuestionsApi = (params) =>
    request("/ai/generate-questions", { method: "POST", body: params });

export const evaluateAnswerApi = (params) =>
    request("/ai/evaluate-answer", { method: "POST", body: params });
