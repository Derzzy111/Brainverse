const competitions = [
  {
    id: 1,
    title: "Brain Battle",
    category: "General Knowledge",
    description: "Test your knowledge across different subjects.",
    level: "All Classes",
    status: "Open",
    participants: 120,
    duration: "30 minutes",
    questions: [
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: "Mars"
      },
      {
        question: "What is the largest ocean in the world?",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        answer: "Pacific"
      },
      {
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Au", "Go", "Gd"],
        answer: "Au"
      },
      {
        question: "Who wrote Romeo and Juliet?",
        options: [
          "William Shakespeare",
          "Charles Dickens",
          "Chinua Achebe",
          "John Milton"
        ],
        answer: "William Shakespeare"
      }
    ]
  },
  {
    id: 2,
    title: "Science Challenge",
    category: "Science",
    description: "Challenge yourself with Biology, Chemistry and Physics.",
    level: "SS1 - SS3",
    status: "Open",
    participants: 85,
    duration: "45 minutes",
    questions: []
  },
  {
    id: 3,
    title: "Mathematics Masters",
    category: "Mathematics",
    description: "Put your mathematical problem-solving skills to the test.",
    level: "SS1 - SS3",
    status: "Coming Soon",
    participants: 60,
    duration: "40 minutes",
    questions: []
  },
  {
    id: 4,
    title: "Literary Genius",
    category: "English Language",
    description: "Show your understanding of English and literature.",
    level: "All Classes",
    status: "Open",
    participants: 45,
    duration: "30 minutes",
    questions: []
  }
];

export default competitions;