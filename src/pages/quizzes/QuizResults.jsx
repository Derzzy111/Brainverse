import { useLocation, useNavigate } from "react-router-dom";

function QuizResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    subject,
    studentClass,
    department,
    topic,
    score = 0,
    total = 0
  } = location.state || {};

  if (!total) {
    return (
      <div className="quiz-message">
        <h2>Results unavailable</h2>
        <p>Complete a quiz to see your results.</p>
        <button onClick={() => navigate("/quiz-arena")}>
          Back to Quiz Arena
        </button>
      </div>
    );
  }

  const percentage = Math.round((score / total) * 100);

  function getMessage() {
    if (percentage >= 80) return "Excellent work! You're a star!";
    if (percentage >= 60) return "Great job! Keep improving!";
    if (percentage >= 40) return "Good effort! You can do even better!";
    return "Keep practising. Every attempt makes you better!";
  }

  return (
    <div className="quiz-results">

      <div className="results-header">
        <p>QUIZ COMPLETED</p>
        <h1>Your Results</h1>
        <p>{subject} · {topic}</p>
      </div>

      <div className="results-card">

        <div className="score-circle">
          <h1>{percentage}%</h1>
          <p>Your Score</p>
        </div>

        <h2>{score} / {total}</h2>
        <p>{getMessage()}</p>

        <div className="results-details">
          <div>
            <h3>{score}</h3>
            <p>Correct Answers</p>
          </div>

          <div>
            <h3>{total - score}</h3>
            <p>Incorrect Answers</p>
          </div>

          <div>
            <h3>{total}</h3>
            <p>Total Questions</p>
          </div>
        </div>

        <div className="results-buttons">
          <button
            onClick={() =>
              navigate("/quiz-play", {
                state: { subject, studentClass, department, topic }
              })
            }
          >
            Retry Quiz
          </button>

          <button onClick={() => navigate("/quiz-arena")}>
            Back to Quiz Arena
          </button>
        </div>

      </div>
    </div>
  );
}

export default QuizResults;