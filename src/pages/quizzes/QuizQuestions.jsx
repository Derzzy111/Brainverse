import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import quizzes from "../../data/quizzes";

function QuizQuestions() {
  const location = useLocation();
  const navigate = useNavigate();

  const { subject, studentClass, department, topic } =
    location.state || {};

  const classKey = studentClass?.toUpperCase();

  const questions =
    quizzes[classKey]?.[department]?.[subject]?.questions?.[topic] || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);

  if (!topic || questions.length === 0) {
    return (
      <div className="quiz-message">
        <h2>No questions available</h2>
        <p>Questions for this topic haven't been added yet.</p>
        <button onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  
  function handleNext() {
  if (!selectedAnswer) return;

  const newScore =
    score + (selectedAnswer === question.answer ? 1 : 0);

  setScore(newScore);

  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer("");
  } else {
    navigate("/quiz-results", {
state: {
  subject,
  studentClass,
  department,
  topic,
  score: newScore,
  total: questions.length
}
    });
  }
}

  return (
    <div className="quiz-questions">

      <div className="quiz-question-header">
        <p>{subject} · {topic}</p>

        <h2>
          Question {currentQuestion + 1} of {questions.length}
        </h2>
        <div className="quiz-question-header">
  <p>{subject} · {topic}</p>

  <h2>
    Question {currentQuestion + 1} of {questions.length}
  </h2>

  <div className="quiz-progress">
    <div
      className="quiz-progress-fill"
      style={{
        width: `${((currentQuestion + 1) / questions.length) * 100}%`
      }}
    ></div>
  </div>
</div>
      </div>

      <div className="question-card">
        <h2>{question.question}</h2>

        <div className="answer-options">
          {question.options.map((option) => (
            <button
             
              key={option}
              className={
                selectedAnswer === option ? "selected" : ""
              }
              onClick={() => setSelectedAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          
          disabled={!selectedAnswer}
          onClick={handleNext}
        >
          {currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question →"}
        </button>
      </div>

    </div>
  );
}

export default QuizQuestions;