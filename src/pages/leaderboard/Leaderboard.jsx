import { useState } from "react";
import leaderboard from "../../data/leaderboard";

function Leaderboard() {
  const [selectedClass, setSelectedClass] = useState("All");
  const [search, setSearch] = useState("");

  const sortedStudents = [...leaderboard].sort(
    (a, b) => b.points - a.points
  );

  const filteredStudents = sortedStudents.filter((student) => {
    const matchesClass =
      selectedClass === "All" ||
      student.studentClass === selectedClass;

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase());

    return matchesClass && matchesSearch;
  });

  const currentStudent = sortedStudents.find(
    (student) => student.username === "@amaraj"
  );

  return (
    <div className="leaderboard-page">

      <div className="leaderboard-header">
        <p className="page-label">BRAINVERSE RANKINGS</p>
        <h1>Leaderboard 🏆</h1>
        <p>Discover the brightest minds on Brainverse!</p>
      </div>

      <div className="leaderboard-highlight">
        <div>
          <p>YOUR CURRENT POSITION</p>
          <h2>#{sortedStudents.findIndex(
            student => student.id === currentStudent?.id
          ) + 1}</h2>
          <span>{currentStudent?.name}</span>
        </div>

        <div>
          <p>YOUR POINTS</p>
          <h2>{currentStudent?.points.toLocaleString()}</h2>
          <span>Brainverse Points</span>
        </div>
      </div>

      <div className="leaderboard-controls">

        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="All">All Classes</option>
          <option value="SS1">SS1</option>
          <option value="SS2">SS2</option>
          <option value="SS3">SS3</option>
        </select>

      </div>

      <div className="leaderboard-table-container">

        <div className="leaderboard-table-header">
          <h2>Top Students</h2>
          <span>{filteredStudents.length} Students</span>
        </div>

        <div className="leaderboard-table">

          <div className="leaderboard-row leaderboard-column-heading">
            <span>Rank</span>
            <span>Student</span>
            <span>Class</span>
            <span>Quizzes</span>
            <span>Points</span>
          </div>

          {filteredStudents.map((student, index) => (
            <div
              className={
                student.username === "@amaraj"
                  ? "leaderboard-row current-student"
                  : "leaderboard-row"
              }
              key={student.id}
            >

              <span className="leaderboard-rank">
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : `#${index + 1}`}
              </span>

              <div className="leaderboard-student">
                <div className="student-avatar">
                  {student.name.charAt(0)}
                </div>

                <div>
                  <h4>{student.name}</h4>
                  <p>{student.username}</p>
                </div>
              </div>

              <span>{student.studentClass}</span>

              <span>{student.quizzesCompleted}</span>

              <strong>{student.points.toLocaleString()}</strong>

            </div>
          ))}

          {filteredStudents.length === 0 && (
            <p className="leaderboard-empty">
              No students found.
            </p>
          )}

        </div>
      </div>

    </div>
  );
}

export default Leaderboard;