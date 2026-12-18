import { useNavigate } from "react-router-dom";
import competitions from "../../data/competitions";

function Competitions() {
  const navigate = useNavigate();

  return (
    <div className="competitions-page">

      <div className="competitions-header">
        <p className="page-label">BRAINVERSE CHALLENGES</p>
        <h1>Competitions 🏆</h1>
        <p>
          Challenge yourself, compete with other students
          and show what you know!
        </p>
      </div>

      <div className="competition-stats">
        <div className="competition-stat">
          <h2>{competitions.length}</h2>
          <p>Total Competitions</p>
        </div>

        <div className="competition-stat">
          <h2>
            {competitions.filter(c => c.status === "Open").length}
          </h2>
          <p>Open Competitions</p>
        </div>

        <div className="competition-stat">
          <h2>0</h2>
          <p>Joined by You</p>
        </div>
      </div>

      <div className="competition-section-heading">
        <h2>Explore Competitions</h2>
        <p>Choose a challenge and get ready to compete.</p>
      </div>

      <div className="competitions-grid">
        {competitions.map((competition) => (
          <div className="competition-card" key={competition.id}>

            <div className="competition-card-top">
              <span className="competition-category">
                {competition.category}
              </span>

              <span className={
                competition.status === "Open"
                  ? "competition-status open"
                  : "competition-status coming"
              }>
                {competition.status}
              </span>
            </div>

            <h2>{competition.title}</h2>

            <p className="competition-description">
              {competition.description}
            </p>

            <div className="competition-info">
              <p>🎓 {competition.level}</p>
              <p>👥 {competition.participants} Participants</p>
              <p>⏱️ {competition.duration}</p>
            </div>

            <button
              type="button"
              className="competition-join-button"
              disabled={competition.status !== "Open"}
              onClick={() =>
                navigate("/competition-details", {
                  state: { competition }
                })
              }
            >
              {competition.status === "Open"
                ? "Join Competition →"
                : "Coming Soon"}
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Competitions;