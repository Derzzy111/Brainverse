import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

              <img
  src="/Neon Brainverse Crown Emblem.png"
  alt="BRAINVERSE Logo"
  className="sidebar-logo"
/>

          <nav>
              
  <NavLink className="main" to="/dashboard">Home</NavLink>

  <NavLink className="main" to="/leaderboard">Leaderboard</NavLink>

  <NavLink className="main" to="/quiz-arena">Daily Quizzes</NavLink>

  <NavLink className="main" to="/competitions">Competitions</NavLink>

  <NavLink className="main" to="/friends">Friends</NavLink>

  <NavLink className="main" to="/avatar">Avatar</NavLink>

  <NavLink className="main" to="/rewards">Rewards</NavLink>

  <NavLink className="main" to="/settings">Settings</NavLink>
  
  <NavLink className="main" to="/profile"><span>My Profile</span></NavLink>
  
  

</nav>
        

    </aside>
  );
}

export default Sidebar;