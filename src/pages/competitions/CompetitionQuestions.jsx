import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function CompetitionQuestions() {
  const location = useLocation();
  const navigate = useNavigate();

  const competition = location.state?.competition;
  const questions = competition?.questions || [];

  const durationInMinutes = parseInt(competition?.duration) || 30;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(durationInMinutes * 60);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const submitted = useRef(false);

  function finishCompetition() {
    if (submitted.current) return;

    submitted.current = true;

    const score = questions.reduce((total, question, index) => {
      return total + (answers[index] === question.answer ? 1 : 0);
    }, 0);

    navigate("/competition-results", {
      state: {
        competition,
        score,
        total: questions.length
      }
    });
  }

  useEffect(() => {
    if (!competition || questions.length === 0 || submitted.current) return;

    if (timeLeft <= 0) {
      finishCompetition();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(previous => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, competition, questions.length]);

  if (!competition) {
    return (
      <div className="quiz-message">
        <h2>Competition not found</h2>
        <button type="button" onClick={() => navigate("/competitions")}>
          Back to Competitions
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-message">
        <h2>No questions available yet</h2>
        <p>Questions for this competition haven't been added.</p>
        <button type="button" onClick={() => navigate("/competitions")}>
          Back to Competitions
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  function selectAnswer(option) {
    setAnswers(previous => ({
      ...previous,
      [currentQuestion]: option
    }));
  }

  function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(previous => previous + 1);
    } else {
      setShowConfirmation(true);
    }
  }

  return (
    <div className="competition-questions">

      <div className="competition-quiz-header">
        <div>
          <p>COMPETITION</p>
          <h1>{competition.title}</h1>
        </div>

        <div className="competition-timer">
          ⏱️ {minutes}:{seconds.toString().padStart(2, "0")}
        </div>
      </div>

      <div className="competition-progress">
        <div
          className="competition-progress-fill"
          style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%`
          }}
        ></div>
      </div>

      <div className="competition-question-card">

        <p className="competition-question-number">
          QUESTION {currentQuestion + 1} OF {questions.length}
        </p>

        <h2>{question.question}</h2>

        <div className="competition-answer-options">
          {question.options.map((option, index) => (
            <button
              type="button"
              key={option}
              className={
                answers[currentQuestion] === option ? "selected" : ""
              }
              onClick={() => selectAnswer(option)}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>

        <div className="competition-question-footer">

          <button
            type="button"
            className="competition-previous-button"
            disabled={currentQuestion === 0}
            onClick={() => setCurrentQuestion(previous => previous - 1)}
          >
            ← Previous
          </button>

          <button
            type="button"
            className="competition-next-button"
            onClick={nextQuestion}
          >
            {currentQuestion === questions.length - 1
              ? "Submit Competition"
              : "Next Question →"}
          </button>

        </div>
      </div>

      {showConfirmation && (
        <div className="confirmation-overlay">
          <div className="confirmation-box">
            <h2>Submit Competition?</h2>

            <p>
              Are you sure you want to submit your answers?
              You won't be able to change them afterwards.
            </p>

            <div className="confirmation-buttons">
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
              >
                Go Back
              </button>

              <button
                type="button"
                onClick={finishCompetition}
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default CompetitionQuestions;