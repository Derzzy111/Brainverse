import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import friendsData from "../../data/friends";

function CompetitionLobby() {
  const location = useLocation();
  const navigate = useNavigate();

  const competition = location.state?.competition;

  const [activeTab, setActiveTab] = useState("participants");
  const [isReady, setIsReady] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [search, setSearch] = useState("");

  const [participants] = useState([
    { id: 1, name: "David Johnson", studentClass: "SS2", ready: true },
    { id: 2, name: "Sarah Williams", studentClass: "SS2", ready: true },
    { id: 3, name: "Daniel Smith", studentClass: "SS3", ready: false },
    { id: 4, name: "Amara James", studentClass: "SS1", ready: true }
  ]);

  const [invitations, setInvitations] = useState([]);

  const friends = friendsData.friends;

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(search.toLowerCase())
  );

  const pendingInvitations = invitations.filter(
    invitation => invitation.status === "Pending"
  );

  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      navigate("/competition-questions", {
        state: { competition }
      });
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(previous => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, competition, navigate]);

  function inviteFriend(friend) {
    const alreadyInvited = invitations.some(
      invitation => invitation.friend.id === friend.id
    );

    if (alreadyInvited) return;

    setInvitations(previous => [
      ...previous,
      {
        id: friend.id,
        friend,
        status: "Pending"
      }
    ]);
  }

  function cancelInvitation(id) {
    setInvitations(previous =>
      previous.filter(invitation => invitation.id !== id)
    );
  }

  function startCompetition() {
    if (!isReady || countdown !== null) return;

    setCountdown(5);
  }

  if (!competition) {
    return (
      <div className="competition-lobby">
        <h2>Competition not found</h2>
        <button onClick={() => navigate("/competitions")}>
          Back to Competitions
        </button>
      </div>
    );
  }

  return (
    <div className="competition-lobby">

      {/* HEADER */}

      <div className="lobby-header">
        <p className="page-label">COMPETITION ARENA</p>
        <h1>{competition.title}</h1>
        <p>Get ready to compete with other students!</p>
      </div>

      {/* COUNTDOWN */}

      {countdown !== null && (
        <div className="lobby-countdown">
          {countdown === 0 ? "STARTING..." : countdown}
        </div>
      )}

      {/* STATS */}

      <div className="lobby-stats">

        <div>
          <h2>{participants.length}</h2>
          <p>Participants</p>
        </div>

        <div>
          <h2>{participants.filter(person => person.ready).length}</h2>
          <p>Ready</p>
        </div>

        <div>
          <h2>{pendingInvitations.length}</h2>
          <p>Pending Invites</p>
        </div>

      </div>

      {/* TABS */}

      <div className="lobby-tabs">

        <button
          className={activeTab === "participants" ? "active" : ""}
          onClick={() => setActiveTab("participants")}
        >
          Participants
        </button>

        <button
          className={activeTab === "invite" ? "active" : ""}
          onClick={() => setActiveTab("invite")}
        >
          Invite Friends
        </button>

        <button
          className={activeTab === "invitations" ? "active" : ""}
          onClick={() => setActiveTab("invitations")}
        >
          Invitations ({invitations.length})
        </button>

      </div>

      {/* PARTICIPANTS TAB */}

      {activeTab === "participants" && (
        <section className="lobby-section">

          <h2>Competition Participants 👥</h2>

          <div className="lobby-participants">

            {participants.map(person => (
              <div className="lobby-participant" key={person.id}>

                <div className="lobby-avatar">
                  {person.name.charAt(0)}
                </div>

                <div className="lobby-person-info">
                  <h3>{person.name}</h3>
                  <p>{person.studentClass}</p>
                </div>

                <span className={
                  person.ready ? "ready-status" : "waiting-status"
                }>
                  {person.ready ? "Ready" : "Waiting"}
                </span>

              </div>
            ))}

          </div>

        </section>
      )}

      {/* INVITE FRIENDS TAB */}

      {activeTab === "invite" && (
        <section className="lobby-section">

          <h2>Invite Your Friends ✉️</h2>

          <p className="lobby-description">
            Find friends and invite them to compete with you.
          </p>

          <input
            type="text"
            className="lobby-friend-search"
            placeholder="Search friends..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <div className="lobby-invite-list">

            {filteredFriends.map(friend => {
              const alreadyInvited = invitations.some(
                invitation => invitation.friend.id === friend.id
              );

              return (
                <div className="lobby-invite-card" key={friend.id}>

                  <div className="lobby-avatar">
                    {friend.name.charAt(0)}
                  </div>

                  <div className="lobby-person-info">
                    <h3>{friend.name}</h3>
                    <p>
                      {friend.studentClass} • {friend.department}
                    </p>
                  </div>

                  <button
                    className={
                      alreadyInvited
                        ? "invited-button"
                        : "invite-button"
                    }
                    onClick={() => inviteFriend(friend)}
                    disabled={alreadyInvited}
                  >
                    {alreadyInvited ? "Invited ✓" : "+ Invite"}
                  </button>

                </div>
              );
            })}

            {filteredFriends.length === 0 && (
              <p className="friends-empty">No friends found.</p>
            )}

          </div>

        </section>
      )}

      {/* INVITATIONS TAB */}

      {activeTab === "invitations" && (
        <section className="lobby-section">

          <h2>Sent Invitations 📩</h2>

          {invitations.length === 0 ? (
            <div className="lobby-empty">
              <span>📭</span>
              <h3>No invitations yet</h3>
              <p>Invite friends to compete with you!</p>
              <button onClick={() => setActiveTab("invite")}>
                Invite Friends
              </button>
            </div>
          ) : (
            <div className="lobby-invite-list">

              {invitations.map(invitation => (
                <div className="lobby-invite-card" key={invitation.id}>

                  <div className="lobby-avatar">
                    {invitation.friend.name.charAt(0)}
                  </div>

                  <div className="lobby-person-info">
                    <h3>{invitation.friend.name}</h3>
                    <p>{invitation.friend.studentClass}</p>
                  </div>

                  <span className="waiting-status">
                    {invitation.status}
                  </span>

                  {invitation.status === "Pending" && (
                    <button
                      className="cancel-invite-button"
                      onClick={() => cancelInvitation(invitation.id)}
                    >
                      Cancel
                    </button>
                  )}

                </div>
              ))}

            </div>
          )}

        </section>
      )}

      {/* READY AND START BUTTONS */}

      <div className="lobby-bottom">

        <button
          className={`lobby-ready-button ${isReady ? "active" : ""}`}
          onClick={() => setIsReady(!isReady)}
          disabled={countdown !== null}
        >
          {isReady ? "✓ You're Ready" : "I'm Ready"}
        </button>

        <button
          className="lobby-start-button"
          onClick={startCompetition}
          disabled={!isReady || countdown !== null}
        >
          Start Competition →
        </button>

      </div>

      <p className="lobby-note">
        Make sure you're ready before starting!
      </p>

    </div>
  );
}

export default CompetitionLobby;