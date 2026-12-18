import { useLocation, useNavigate } from "react-router-dom";

function CompetitionDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const competition = location.state?.competition;

  if (!competition) {
    return (
      <div className="quiz-message">
        <h2>Competition not found</h2>
        <button onClick={() => navigate("/competitions")}>
          Back to Competitions
        </button>
      </div>
    );
  }

  return (
    <div className="competition-details">

      <button
        type="button"
        className="back-button"
        onClick={() => navigate("/competitions")}
      >
        ← Back to Competitions
      </button>

      <div className="competition-details-header">
        <span>{competition.category}</span>
        <h1>{competition.title}</h1>
        <p>{competition.description}</p>
      </div>

      <div className="competition-details-grid">

        <div>
          <h3>🎓 Eligible Classes</h3>
          <p>{competition.level}</p>
        </div>

        <div>
          <h3>⏱️ Duration</h3>
          <p>{competition.duration}</p>
        </div>

        <div>
          <h3>👥 Participants</h3>
          <p>{competition.participants}</p>
        </div>

        <div>
          <h3>📌 Status</h3>
          <p>{competition.status}</p>
        </div>

      </div>

      <div className="competition-rules">
        <h2>Competition Instructions</h2>

        <ul>
          <li>Read every question carefully.</li>
          <li>Choose the answer you believe is correct.</li>
          <li>Complete the competition within the given time.</li>
          <li>Compete fairly with other students.</li>
          <li>Your final score will be displayed after completion.</li>
        </ul>
      </div>

      <button
        type="button"
        className="competition-start-button"
        disabled={competition.status !== "Open"}
        onClick={() =>
          navigate("/competition-lobby", {
            state: { competition }
          })
        }
      >
        {competition.status === "Open"
          ? "Enter Competition Lobby →"
          : "Coming Soon"}
      </button>

    </div>
  );
}

export default CompetitionDetails;