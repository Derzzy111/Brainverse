import { Routes, Route, Navigate } from "react-router-dom";
import QuizPlay from "../pages/quizzes/QuizPlay";
import QuizQuestions from "../pages/quizzes/QuizQuestions";
import QuizResults from "../pages/quizzes/QuizResults";

import StudentLayout from "../layouts/StudentLayout";

import Dashboard from "../pages/dashboard/Dashboard";
import QuizArena from "../pages/quizzes/QuizArena";
import QuizDetails from "../pages/quizzes/QuizDetails";
import Competitions from "../pages/competitions/Competitions";
import CompetitionDetails from "../pages/competitions/CompetitionDetails";
import CompetitionQuestions from "../pages/competitions/CompetitionQuestions";
import CompetitionResults from "../pages/competitions/CompetitionResults";
import Leaderboard from "../pages/leaderboard/Leaderboard";
import Rewards from "../pages/rewards/Rewards";
import CompetitionLobby from "../pages/competitions/CompetitionLobby";
import Friends from "../pages/friends/Friends";
import Profile from "../pages/profile/Profile";
import Notifications from "../pages/notifications/notifications";
import Settings from "../pages/settings/Settings";


function AppRoutes() {
  return (
    <Routes>
      <Route element={<StudentLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={<Dashboard />} />

        {/* Daily Quizzes button opens Quiz Arena */}
              <Route path="/quiz-arena" element={<QuizArena />} />
              <Route path="/quizzes/details" element={<QuizDetails />} />
              <Route path="/quiz-play" element={<QuizPlay />} />

              <Route path="/quiz-questions" element={<QuizQuestions />} />
              <Route path="/quiz-results" element={<QuizResults />} />
              <Route path="/competitions" element={<Competitions />} />
              <Route
  path="/competition-questions"
  element={<CompetitionQuestions />}
              />
              <Route
  path="/competition-results"
  element={<CompetitionResults />}
/>
              <Route
  path="/competition-details"
  element={<CompetitionDetails />}
              />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route
  path="/competition-lobby"
                  element={<CompetitionLobby />}
                  
              />
              <Route path="/friends" element={<Friends />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings />} />
              
             
      </Route>
    </Routes>
  );
}

export default AppRoutes;