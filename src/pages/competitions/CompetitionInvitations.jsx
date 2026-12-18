import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CompetitionInvitations() {
  const navigate = useNavigate();

  const [invitations, setInvitations] = useState([
    {
      id: 1,
      competition: "Brain Battle",
      host: "David Johnson",
      category: "General Knowledge",
      duration: "30 minutes",
      status: "Pending"
    },
    {
      id: 2,
      competition: "Science Challenge",
      host: "Sarah Williams",
      category: "Science",
      duration: "45 minutes",
      status: "Pending"
    }
  ]);

  function acceptInvitation(id) {
    setInvitations(previous =>
      previous.map(invitation =>
        invitation.id === id
          ? { ...invitation, status: "Accepted" }
          : invitation
      )
    );
  }

  function declineInvitation(id) {
    setInvitations(previous =>
      previous.map(invitation =>
        invitation.id === id
          ? { ...invitation, status: "Declined" }
          : invitation
      )
    );
  }

  return (
    <div className="competition-invitations-page">

      <div className="invitations-header">
        <p className="page-label">BRAINVERSE COMPETITIONS</p>
        <h1>Competition Invitations 📩</h1>
        <p>Join your friends and compete together!</p>
      </div>

      <div className="invitations-list">

        {invitations.map(invitation => (
          <div className="invitation-card" key={invitation.id}>

            <div className="invitation-card-top">
              <span className="invitation-icon">🏆</span>

              <span className={`invitation-status ${invitation.status.toLowerCase()}`}>
                {invitation.status}
              </span>
            </div>

            <h2>{invitation.competition}</h2>

            <p className="invitation-host">
              Invited by <strong>{invitation.host}</strong>
            </p>

            <div className="invitation-details">
              <span>📚 {invitation.category}</span>
              <span>⏱️ {invitation.duration}</span>
            </div>

            {invitation.status === "Pending" && (
              <div className="invitation-buttons">
                <button
                  className="accept-invitation"
                  onClick={() => acceptInvitation(invitation.id)}
                >
                  Accept Invitation
                </button>

                <button
                  className="decline-invitation"
                  onClick={() => declineInvitation(invitation.id)}
                >
                  Decline
                </button>
              </div>
            )}

            {invitation.status === "Accepted" && (
              <button
                className="join-invitation"
                onClick={() => navigate("/competitions")}
              >
                View Competitions →
              </button>
            )}

            {invitation.status === "Declined" && (
              <p className="invitation-declined">
                You declined this invitation.
              </p>
            )}

          </div>
        ))}

        {invitations.length === 0 && (
          <p>No competition invitations yet.</p>
        )}

      </div>

    </div>
  );
}

export default CompetitionInvitations;