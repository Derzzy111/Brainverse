
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import subjectsData from "../../data/subjects";


const departmentIcons = {
  Science: "🔬",
  Commercial: "💼",
  Arts: "🎨"
};

const subjectIcons = {
  Mathematics: "📐",
  "General Mathematics": "📐",
  "English Language": "📚",
  Biology: "🧬",
  Chemistry: "⚗️",
  Physics: "⚡",
  "Further Mathematics": "📊",
  "Agricultural Science": "🌱",
  Agriculture: "🌱",
  Economics: "📈",
  "Financial Accounting": "🧾",
  "Accounting (Financial Accounting)": "🧾",
  Commerce: "🛒",
  Marketing: "📢",
  Insurance: "🛡️",
  "Office Practice": "📁",
  Government: "🏛️",
  "Christian Religious Studies": "✝️",
  "Islamic Studies": "📖",
  "Literature-in-English": "📕",
  Geography: "🌍",
  "Computer Studies": "💻",
  "Digital Technologies": "🖥️",
  "Civic Education": "🤝",
  "Citizenship and Heritage Studies": "🌍",
  "Visual Arts": "🖌️",
  Music: "🎵",
  "Home Management": "🏡",
  "Foods and Nutrition": "🍎",
  "Technical Drawing": "📏"
};

function getStudentInfo() {
  return {
    studentClass: "SS2",
    department: "Science"
  };
}

function QuizArena() {
  const navigate = useNavigate();

  const studentInfo = getStudentInfo();

  const studentClass = studentInfo.studentClass;

  const classData = subjectsData[studentClass];

  const [activeDepartment, setActiveDepartment] = useState(
    studentInfo.department || "Science"
  );

  const [searchTerm, setSearchTerm] = useState("");

  if (!studentClass || !classData) {
    return (
      <div className="quiz-arena">
        <div className="quiz-message">
          <h2>Class information unavailable</h2>
          <p>
            We couldn't find your registered class.
            Please check your account details.
          </p>
        </div>
      </div>
    );
  }

  const departments = classData.departments || {};

  const availableDepartments = Object.keys(departments);

  const currentSubjects = departments[activeDepartment] || [];

  const filteredSubjects = currentSubjects.filter((subject) =>
    subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function openSubject(subject) {
    navigate("/quizzes/details", {
      state: {
        subject,
        studentClass,
        department: activeDepartment
      }
    });
  }

  return (
    <div className="quiz-arena">

      <div className="quiz-arena-header">
        <div>
          <p className="quiz-eyebrow">
            BRAINVERSE LEARNING SPACE
          </p>

          <h1>Quiz Arena 🎯</h1>

          <p className="quiz-description">
            Learn, practise and challenge yourself.
            Your quizzes are organised according to your class.
          </p>
        </div>

        <div className="class-badge">
          {studentClass}
        </div>
      </div>

      <div className="department-section">
        <div className="section-heading">
          <h2>Choose Your Department</h2>

          <p>
            Explore subjects in your academic department.
          </p>
        </div>

        <div className="department-grid">

          {availableDepartments.map((department) => (
              <button
              type="button"
              key={department}
              className={`department-card ${
                activeDepartment === department ? "active" : ""
              }`}
              onClick={() => {
                setActiveDepartment(department);
                setSearchTerm("");
              }}
            >
              <span className="department-icon">
                {departmentIcons[department] || "📘"}
              </span>

              <h3>{department}</h3>

              <p>
                {departments[department].length} subjects
              </p>

              <span className="department-arrow">
                Explore →
              </span>
            </button>
          ))}

        </div>
      </div>

      <div className="subjects-section">

        <div className="subjects-header">
          <div>
            <p className="quiz-eyebrow">
              {studentClass} DEPARTMENT
            </p>

            <h2>{activeDepartment} Subjects</h2>

            <p>
              Select a subject to explore its topics.
            </p>
          </div>

          <span className="subject-count">
            {filteredSubjects.length} subjects
          </span>
        </div>

        <div className="quiz-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search subjects..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>

        {filteredSubjects.length === 0 ? (

          <div className="quiz-message">
            <h3>No subjects found</h3>
            <p>Try another search.</p>
          </div>

        ) : (

          <div className="subject-grid">

            {filteredSubjects.map((subject) => (

            <button
  type="button"
  key={subject}
  className="subject-card"
  onClick={() => openSubject(subject)}
>
                <div className="subject-icon">
                  {subjectIcons[subject] || "📘"}
                </div>

                <h3>{subject}</h3>

                <p>
                  {activeDepartment} Department
                </p>

                <span className="subject-card-link">
                  Explore subject →
                </span>
              </button>

            ))}

          </div>

        )}

      </div>

      {classData.core && (
        <div className="core-subjects">
          <h2>Core Subjects</h2>

          <p>
            Subjects shared across departments.
          </p>

          <div className="core-subject-grid">
            {classData.core.map((subject) => (
              <button
                key={subject}
                className="subject-card core-card"
                onClick={() =>
                  navigate("/quizzes/details", {
                    state: {
                      subject,
                      studentClass,
                      department: "Core"
                    }
                  })
                }
              >
                <div className="subject-icon">
                  {subjectIcons[subject] || "📘"}
                </div>

                <h3>{subject}</h3>

                <span className="subject-card-link">
                  Explore subject →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default QuizArena;
