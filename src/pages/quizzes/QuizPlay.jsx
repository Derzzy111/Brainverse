import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function QuizPlay() {
  const location = useLocation();
  const navigate = useNavigate();

  const { subject, studentClass, department, topic } =
    location.state || {};

  const [quizLength, setQuizLength] = useState(15);

  if (!topic) {
    return (
      <div className="quiz-message">
        <h2>Quiz information unavailable</h2>
        <button onClick={() => navigate("/quiz-arena")}>
          Back to Quiz Arena
        </button>
      </div>
    );
  }

  const quizLengths = [
    { number: 3, title: "Quick Quiz", description: "A quick knowledge check." },
    { number: 10, title: "Short Quiz", description: "A little more practice." },
    { number: 15, title: "Standard Quiz", description: "A balanced challenge." },
    { number: 25, title: "Challenge Quiz", description: "Put your knowledge to work." },
    { number: 35, title: "Expert Quiz", description: "Ready for a bigger challenge?" },
    { number: 45, title: "Full Test", description: "The ultimate knowledge test." }
  ];

  function startQuiz() {
    navigate("/quiz-questions", {
      state: {
        subject,
        studentClass,
        department,
        topic,
        quizLength
      }
    });
  }

  return (
    <div className="quiz-play">

      <button type="button" onClick={() => navigate(-1)}>
        ← Back to Topics
      </button>

      <div className="quiz-play-header">
        <p>{department} Department</p>
        <h1>{topic}</h1>
        <h3>{subject} · {studentClass}</h3>
        <p>Get ready to test your knowledge!</p>
      </div>

      <div className="quiz-instructions">
        <h2>Quiz Instructions</h2>
        <p>Read each question carefully.</p>
        <p>Select the correct answer.</p>
        <p>Try your best and have fun!</p>
      </div>

      <div className="quiz-length-section">
        <h2>Choose Your Quiz Length</h2>
        <p>How many questions would you like to answer?</p>

        <div className="quiz-length-grid">
          {quizLengths.map((item) => (
            <button
              type="button"
              key={item.number}
              className={
                quizLength === item.number
                  ? "quiz-length-card active"
                  : "quiz-length-card"
              }
              onClick={() => setQuizLength(item.number)}
            >
              <h3>{item.number}</h3>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="start-quiz-button"
        onClick={startQuiz}
      >
        Start Quiz →
      </button>

    </div>
  );
}

export default QuizPlay;