import { useLocation, useNavigate } from "react-router-dom";
import quizzes from "../../data/quizzes";

function QuizDetails() {
  const location = useLocation();
    const navigate = useNavigate();

    const {
    subject,
    studentClass,
    department
  } = location.state || {};


    const classKey = studentClass?.toUpperCase();

const subjectData = quizzes[classKey]?.[department]?.[subject];

const topics = subjectData?.topics || [];
    

  
  if (!subject) {
    return (
      <div className="quiz-details">
        <h2>Quiz information unavailable</h2>
        <button onClick={() => navigate("/quiz-arena")}>
          Back to Quiz Arena
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-details">

      <button
        className="back-button"
        onClick={() => navigate("/quiz-arena")}
      >
        ← Back to Quiz Arena
      </button>

      <div className="quiz-details-header">
        <p>{department} Department</p>

        <h1>{subject}</h1>

        <p>{studentClass}</p>

        <p>
          Get ready to test your knowledge in {subject}.
        </p>
      </div>

      <div className="quiz-details-info">

        <div className="quiz-info-card">
          <h3>Subject</h3>
          <p>{subject}</p>
        </div>

        <div className="quiz-info-card">
          <h3>Class</h3>
          <p>{studentClass}</p>
        </div>

        <div className="quiz-info-card">
          <h3>Department</h3>
          <p>{department}</p>
        </div>

      </div>

      <div className="quiz-topics-section">
        <h2>Available Topics</h2>

        <p>
          Choose a topic to begin your quiz.
        </p>

     <div className="topics-grid">

  {topics.length > 0 ? (

    topics.map((topic, index) => (

  <button
    type="button"
    className="topic-card"
    key={index}
    onClick={() => {
      navigate("/quiz-play", {
        state: {
          subject,
          studentClass,
          department,
          topic
        }
      });
    }}
  >
    <h3>{topic}</h3>

    <p>Test your knowledge of {topic}.</p>

    <span>Start Quiz →</span>

  </button>

))

  ) : (

    <div className="quiz-message">
      <h3>No topics available yet</h3>
      <p>Topics for this subject will appear here.</p>
    </div>

  )}

</div>
      </div>

    </div>
  );
}

export default QuizDetails;