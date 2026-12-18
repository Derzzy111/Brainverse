import { useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [student, setStudent] = useState({
    name: "Amara James",
    username: "@amaraj",
    studentClass: "SS2",
    department: "Science",
    school: "Brainverse Academy",
    bio: "Learning something new every day!",
    points: 2450,
    quizzesCompleted: 35,
    competitionsJoined: 8,
    friends: 12
  });

  function handleChange(event) {
    setStudent({
      ...student,
      [event.target.name]: event.target.value
    });
  }

  return (
    <div className="profile-page">

      <div className="profile-header">
        <p className="page-label">BRAINVERSE COMMUNITY</p>
        <h1>My Profile 👤</h1>
        <p>Your learning journey, all in one place.</p>
      </div>

      <div className="profile-main-card">

        <div className="profile-cover"></div>

        <div className="profile-information">

          <div className="profile-avatar">
            {student.name.charAt(0)}
          </div>

          <div className="profile-name-section">
            {isEditing ? (
              <input
                name="name"
                value={student.name}
                onChange={handleChange}
                className="profile-edit-input"
              />
            ) : (
              <h2>{student.name}</h2>
            )}

            <p>{student.username}</p>

            <div className="profile-tags">
              <span>{student.studentClass}</span>
              <span>{student.department}</span>
            </div>
          </div>

          <button
            className="profile-edit-button"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Save Changes" : "Edit Profile"}
          </button>

        </div>

        <div className="profile-bio">
          <h3>About Me</h3>

          {isEditing ? (
            <textarea
              name="bio"
              value={student.bio}
              onChange={handleChange}
              className="profile-edit-input"
            />
          ) : (
            <p>{student.bio}</p>
          )}

          <p className="profile-school">
            🏫 {student.school}
          </p>
        </div>

      </div>

      <section className="profile-stats-section">
        <h2>My Learning Stats 📊</h2>

        <div className="profile-stats-grid">

          <div className="profile-stat-card">
            <span>⭐</span>
            <h2>{student.points.toLocaleString()}</h2>
            <p>Total Points</p>
          </div>

          <div className="profile-stat-card">
            <span>📝</span>
            <h2>{student.quizzesCompleted}</h2>
            <p>Quizzes Completed</p>
          </div>

          <div className="profile-stat-card">
            <span>🏆</span>
            <h2>{student.competitionsJoined}</h2>
            <p>Competitions Joined</p>
          </div>

          <div className="profile-stat-card">
            <span>👥</span>
            <h2>{student.friends}</h2>
            <p>Friends</p>
          </div>

        </div>
      </section>

      <section className="profile-achievements">
        <h2>My Achievements 🏅</h2>

        <div className="profile-achievement-grid">
          <div className="profile-achievement-card">
            <span>🔥</span>
            <h3>First Steps</h3>
            <p>Completed your first quiz.</p>
          </div>

          <div className="profile-achievement-card">
            <span>🧠</span>
            <h3>Brain Power</h3>
            <p>Completed 25 quizzes.</p>
          </div>

          <div className="profile-achievement-card">
            <span>🏆</span>
            <h3>Competitor</h3>
            <p>Joined your first competition.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Profile;