import { useState } from "react";
import friendsData from "../../data/friends";

function Friends() {
  const [friends, setFriends] = useState(friendsData.friends);
  const [requests, setRequests] = useState(friendsData.requests);
  const [suggestions, setSuggestions] = useState(friendsData.suggestions);

  const [activeTab, setActiveTab] = useState("friends");
  const [search, setSearch] = useState("");

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredSuggestions = suggestions.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  function acceptRequest(student) {
    setFriends(previous => [
      ...previous,
      { ...student, status: "Offline" }
    ]);

    setRequests(previous =>
      previous.filter(request => request.id !== student.id)
    );
  }

  function declineRequest(id) {
    setRequests(previous =>
      previous.filter(request => request.id !== id)
    );
  }

  function sendRequest(student) {
    setSuggestions(previous =>
      previous.filter(item => item.id !== student.id)
    );
  }

  function removeFriend(id) {
    setFriends(previous =>
      previous.filter(friend => friend.id !== id)
    );
  }

  return (
    <div className="friends-page">

      <div className="friends-header">
        <p className="page-label">BRAINVERSE COMMUNITY</p>
        <h1>Friends 👥</h1>
        <p>Connect, learn and grow together!</p>
      </div>

      <div className="friends-stats">

        <div className="friends-stat-card">
          <h2>{friends.length}</h2>
          <p>My Friends</p>
        </div>

        <div className="friends-stat-card">
          <h2>{requests.length}</h2>
          <p>Friend Requests</p>
        </div>

        <div className="friends-stat-card">
          <h2>{suggestions.length}</h2>
          <p>People to Discover</p>
        </div>

      </div>

      <div className="friends-search">
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </div>

      <div className="friends-tabs">

        <button
          className={activeTab === "friends" ? "active" : ""}
          onClick={() => setActiveTab("friends")}
        >
          My Friends ({friends.length})
        </button>

        <button
          className={activeTab === "requests" ? "active" : ""}
          onClick={() => setActiveTab("requests")}
        >
          Requests ({requests.length})
        </button>

        <button
          className={activeTab === "discover" ? "active" : ""}
          onClick={() => setActiveTab("discover")}
        >
          Discover
        </button>

      </div>

      {activeTab === "friends" && (
        <section className="friends-section">

          <h2>My Friends</h2>

          <div className="friends-grid">

            {filteredFriends.map(friend => (
              <div className="friend-card" key={friend.id}>

                <div className="friend-card-top">
                  <div className="friend-avatar">
                    {friend.name.charAt(0)}
                  </div>

                  <span className={
                    friend.status === "Online"
                      ? "friend-online"
                      : "friend-offline"
                  }>
                    {friend.status}
                  </span>
                </div>

                <h3>{friend.name}</h3>
                <p>{friend.username}</p>

                <div className="friend-details">
                  <span>{friend.studentClass}</span>
                  <span>{friend.department}</span>
                </div>

                <button
                  className="remove-friend-button"
                  onClick={() => removeFriend(friend.id)}
                >
                  Remove Friend
                </button>

              </div>
            ))}

          </div>

          {filteredFriends.length === 0 && (
            <p className="friends-empty">No friends found.</p>
          )}

        </section>
      )}

      {activeTab === "requests" && (
        <section className="friends-section">

          <h2>Friend Requests</h2>

          <div className="friends-grid">

            {requests.map(student => (
              <div className="friend-card" key={student.id}>

                <div className="friend-avatar">
                  {student.name.charAt(0)}
                </div>

                <h3>{student.name}</h3>
                <p>{student.username}</p>

                <div className="friend-details">
                  <span>{student.studentClass}</span>
                  <span>{student.department}</span>
                </div>

                <div className="friend-request-actions">

                  <button
                    className="accept-request-button"
                    onClick={() => acceptRequest(student)}
                  >
                    Accept
                  </button>

                  <button
                    className="decline-request-button"
                    onClick={() => declineRequest(student.id)}
                  >
                    Decline
                  </button>

                </div>

              </div>
            ))}

          </div>

          {requests.length === 0 && (
            <p className="friends-empty">
              You don't have any pending friend requests.
            </p>
          )}

        </section>
      )}

      {activeTab === "discover" && (
        <section className="friends-section">

          <h2>Discover Students</h2>
          <p className="friends-section-description">
            Find other students and make new connections.
          </p>

          <div className="friends-grid">

            {filteredSuggestions.map(student => (
              <div className="friend-card" key={student.id}>

                <div className="friend-avatar">
                  {student.name.charAt(0)}
                </div>

                <h3>{student.name}</h3>
                <p>{student.username}</p>

                <div className="friend-details">
                  <span>{student.studentClass}</span>
                  <span>{student.department}</span>
                </div>

                <button
                  className="add-friend-button"
                  onClick={() => sendRequest(student)}
                >
                  + Add Friend
                </button>

              </div>
            ))}

          </div>

          {filteredSuggestions.length === 0 && (
            <p className="friends-empty">
              No students found.
            </p>
          )}

        </section>
      )}

    </div>
  );
}

export default Friends;