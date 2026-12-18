
import {
  Zap,
  Trophy,
  Users,
  Star,
  Gift,
  Medal,
  Bell,
  CalendarDays,
  Target,
  ChartNoAxesCombined
} from "lucide-react";

function Dashboard() {
  const student = {
    nickname: "BrainQueen"
  };

  return (
    <div className="dashboard">

          {/* WELCOME */}
          <div className="st">
              <h1 >Welcome back, {student.nickname}!</h1>
          </div>
      

          {/* MY CARDS */}
          <div className="dashboard-grid">
      
<div className="dashboard-card">
 <div className="card-icon">
    <Zap size={30} />
</div>
<p className="card-label">DAILY CHALLENGE </p>
<h2>Today's Brain Test</h2>
<p>Test your knowledge and earn Sparks.</p>
</div>
          
    <div className="dashboard-card">
 <div className="card-icon">
    <Trophy size={30} />
  </div>
 <p className="card-label">GLOBAL RANKINGS </p>
<h2>Top students</h2>
 <p>Discover the brightest minds and see who's leading the global leaderboard.</p>
</div>

           <div className="dashboard-card">
 <div className="card-icon">
    <ChartNoAxesCombined size={30} />
  </div>
 <p className="card-label"> YOUR PROGRESS</p>
<h2>My Performance</h2>
 <p>Track your scores, monitor your growth and see how far your knowledge has taken you.</p>
</div>

          <div className="dashboard-card">
 <div className="card-icon">
    <Users size={30} />
  </div>
 <p className="card-label"> COMMUNITY</p>
<h2>Friends Activity</h2>
 <p>Connect with fellow students, share achievements and celebrate victories together.</p>
</div>
          
          <div className="dashboard-card">
 <div className="card-icon">
    <Medal size={30} />
  </div>
 <p className="card-label"> UPCOMING EVENTS</p>
<h2>Competitions</h2>
 <p>Get ready to compete, test your abilities and earn your place among the best.</p>
          </div>
          
          <div className="dashboard-card">
 <div className="card-icon">
    <Gift size={30} />
  </div>
 <p className="card-label"> YOUR ACHIEVEMENTS</p>
<h2>Rewards & Badges</h2>
 <p>Collect rewards, unlock achievements and show off your progress.</p>
          </div>
          
          <div className="dashboard-card">
 <div className="card-icon">
    <Bell size={30} />
  </div>
 <p className="card-label">STAY UPDATED </p>
<h2>Notifications</h2>
 <p>Never miss an important announcement, challenge or competition update.</p>
          </div>
          
          <div className="dashboard-card">
 <div className="card-icon">
    <Star size={30} />
  </div>
 <p className="card-label">FEATURED </p>
<h2>Featured Quiz</h2>
 <p>Discover special quizzes selected to challenge your brilliant mind.</p>
</div>
    

          <div className="dashboard-card">
 <div className="card-icon">
    <Target size={30} />
  </div>
 <p className="card-label"> YOUR GOALS</p>
<h2>Learning Goals</h2>
 <p>Set new targets, stay focused and keep pushing your knowledge further.</p>
</div>
          </div>
          </div>
  );
}

export default Dashboard;
