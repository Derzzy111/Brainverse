import { useLocation, useNavigate } from "react-router-dom";

function CompetitionResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    competition,
    score = 0,
    total = 0
  } = location.state || {};

  if (!competition || !total) {
    return (
      <div className="quiz-message">
        <h2>Results unavailable</h2>
        <p>Complete a competition to see your results.</p>
        <button onClick={() => navigate("/competitions")}>
          Back to Competitions
        </button>
      </div>
    );
  }

  const percentage = Math.round((score / total) * 100);

  function getMessage() {
    if (percentage >= 80) return "Outstanding performance!";
    if (percentage >= 60) return "Great work! Keep it up!";
    if (percentage >= 40) return "Good effort! Keep practising!";
    return "Don't give up. There's always room to improve!";
  }

  return (
    <div className="competition-results">

      <div className="competition-results-header">
        <p>COMPETITION COMPLETED</p>
        <h1>Your Results 🏆</h1>
        <h3>{competition.title}</h3>
      </div>

      <div className="competition-results-card">

        <div className="competition-score-circle">
          <h1>{percentage}%</h1>
          <p>Your Score</p>
        </div>

        <h2>{score} / {total}</h2>
        <p className="competition-result-message">
          {getMessage()}
        </p>

        <div className="competition-result-stats">

          <div>
            <h2>{score}</h2>
            <p>Correct Answers</p>
          </div>

          <div>
            <h2>{total - score}</h2>
            <p>Incorrect Answers</p>
          </div>

          <div>
            <h2>{total}</h2>
            <p>Total Questions</p>
          </div>

        </div>

        <div className="competition-result-buttons">

          <button
            onClick={() =>
              navigate("/competition-questions", {
                state: { competition }
              })
            }
          >
            Try Again
          </button>

          <button onClick={() => navigate("/competitions")}>
            Back to Competitions
          </button>

        </div>

      </div>
    </div>
  );
}

export default CompetitionResults;