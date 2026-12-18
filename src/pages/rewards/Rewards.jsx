import rewards from "../../data/rewards";

function Rewards() {
  const unlockedBadges = rewards.badges.filter(
    badge => badge.unlocked
  );

  const progress = Math.min(
    (rewards.points / 5000) * 100,
    100
  );

  return (
    <div className="rewards-page">

      <div className="rewards-header">
        <p className="page-label">BRAINVERSE REWARDS</p>
        <h1>Rewards Centre 🎁</h1>
        <p>Celebrate your progress and unlock amazing achievements!</p>
      </div>

      <div className="rewards-points-card">
        <div>
          <p>TOTAL BRAINVERSE POINTS</p>
          <h1>{rewards.points.toLocaleString()} ⭐</h1>
          <span>Keep learning. Keep earning!</span>
        </div>

        <div className="points-icon">🏆</div>
      </div>

      <div className="rewards-progress-card">
        <div className="rewards-progress-heading">
          <div>
            <h2>Next Milestone</h2>
            <p>Legendary Scholar 👑</p>
          </div>

          <strong>{rewards.points.toLocaleString()} / 5,000</strong>
        </div>

        <div className="rewards-progress-bar">
          <div
            className="rewards-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="rewards-progress-text">
          {Math.max(5000 - rewards.points, 0).toLocaleString()} more
          points to reach your next milestone!
        </p>
      </div>

      <section className="rewards-section">

        <div className="rewards-section-heading">
          <div>
            <h2>My Badges 🏅</h2>
            <p>Collect badges as you achieve new milestones.</p>
          </div>

          <span>
            {unlockedBadges.length}/{rewards.badges.length} Unlocked
          </span>
        </div>

        <div className="badges-grid">

          {rewards.badges.map(badge => (
            <div
              className={
                badge.unlocked
                  ? "badge-card unlocked"
                  : "badge-card locked"
              }
              key={badge.id}
            >
              <div className="badge-icon">
                {badge.unlocked ? badge.icon : "🔒"}
              </div>

              <h3>{badge.name}</h3>

              <p>{badge.description}</p>

              <span className="badge-status">
                {badge.unlocked ? "Unlocked" : "Locked"}
              </span>
            </div>
          ))}

        </div>
      </section>

      <section className="rewards-section">

        <div className="rewards-section-heading">
          <div>
            <h2>My Achievements ✨</h2>
            <p>Your learning milestones and accomplishments.</p>
          </div>
        </div>

        <div className="achievements-list">

          {rewards.achievements.map(achievement => (
            <div className="achievement-card" key={achievement.id}>

              <div className="achievement-icon">
                {achievement.icon}
              </div>

              <div className="achievement-info">
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>

              <span>{achievement.date}</span>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Rewards;