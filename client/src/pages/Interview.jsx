import { useState } from "react";
import { Link } from "react-router-dom";
import { generateQuestionsApi, evaluateAnswerApi } from "../api/ai.api";

function Interview() {
    const [phase, setPhase] = useState("setup");   // "setup" | "active" | "done"
    const [role, setRole] = useState("");
    const [difficulty, setDifficulty] = useState("medium");
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);     // which question we're on
    const [answer, setAnswer] = useState("");
    const [evaluation, setEvaluation] = useState(null);  // feedback for current question
    const [results, setResults] = useState([]);    // all evaluations, for the summary
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const startInterview = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await generateQuestionsApi({ role, difficulty, count: 3 });
            setQuestions(res.data.questions);
            setPhase("active");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const submitAnswer = async () => {
        setError("");
        setLoading(true);
        try {
            const res = await evaluateAnswerApi({
                role,
                question: questions[current],
                answer
            });
            setEvaluation(res.data.evaluation);
            setResults([...results, res.data.evaluation]);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const nextQuestion = () => {
        setAnswer("");
        setEvaluation(null);
        if (current + 1 < questions.length) {
            setCurrent(current + 1);
        } else {
            setPhase("done");
        }
    };

    // ---------- PHASE 1: SETUP ----------
    if (phase === "setup") {
        return (
            <div>
                <h1>Start an Interview</h1>
                <form onSubmit={startInterview}>
                    <input
                        placeholder="Role, e.g. React developer"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    />
                    <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                    <button type="submit" disabled={loading || !role}>
                        {loading ? "Generating..." : "Start"}
                    </button>
                </form>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <Link to="/dashboard">Back to dashboard</Link>
            </div>
        );
    }

    // ---------- PHASE 2: ACTIVE ----------
    if (phase === "active") {
        return (
            <div>
                <h2>Question {current + 1} of {questions.length}</h2>
                <p>{questions[current]}</p>

                <textarea
                    rows={6}
                    placeholder="Type your answer..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    disabled={!!evaluation}
                />

                {!evaluation && (
                    <button onClick={submitAnswer} disabled={loading || !answer}>
                        {loading ? "Evaluating..." : "Submit Answer"}
                    </button>
                )}

                {evaluation && (
                    <div>
                        <h3>Score: {evaluation.score}/10</h3>
                        <p><b>{evaluation.verdict}</b></p>
                        <h4>Strengths</h4>
                        <ul>{evaluation.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                        <h4>Improvements</h4>
                        <ul>{evaluation.improvements.map((s, i) => <li key={i}>{s}</li>)}</ul>
                        <button onClick={nextQuestion}>
                            {current + 1 < questions.length ? "Next Question" : "Finish"}
                        </button>
                    </div>
                )}

                {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
        );
    }

    // ---------- PHASE 3: DONE ----------
    const average =
        results.reduce((sum, r) => sum + r.score, 0) / results.length;

    return (
        <div>
            <h1>Interview Complete</h1>
            <h2>Average score: {average.toFixed(1)}/10</h2>
            <ol>
                {results.map((r, i) => (
                    <li key={i}>
                        {questions[i]} — <b>{r.score}/10</b>
                    </li>
                ))}
            </ol>
            <Link to="/dashboard">Back to dashboard</Link>
        </div>
    );
}

export default Interview;
