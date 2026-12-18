import { useState } from "react";

function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    competitionInvites: true,
    friendRequests: true,
    soundEffects: true,
    darkMode: true
  });

  function toggleSetting(name) {
    setSettings(previous => ({
      ...previous,
      [name]: !previous[name]
    }));
  }

  const settingGroups = [
    {
      title: "Notifications",
      description: "Manage the updates you receive.",
      options: [
        {
          name: "notifications",
          label: "Push Notifications",
          detail: "Receive notifications from Brainverse."
        },
        {
          name: "competitionInvites",
          label: "Competition Invitations",
          detail: "Get notified when someone invites you."
        },
        {
          name: "friendRequests",
          label: "Friend Requests",
          detail: "Get notified when someone sends you a request."
        }
      ]
    },
    {
      title: "Experience",
      description: "Personalise how Brainverse works.",
      options: [
        {
          name: "soundEffects",
          label: "Sound Effects",
          detail: "Play sounds during quizzes and competitions."
        },
        {
          name: "darkMode",
          label: "Dark Mode",
          detail: "Use the dark appearance."
        }
      ]
    }
  ];

  return (
    <div className="settings-page">

      <div className="settings-header">
        <p className="page-label">BRAINVERSE PREFERENCES</p>
        <h1>Settings ⚙️</h1>
        <p>Make Brainverse feel more like yours.</p>
      </div>

      {settingGroups.map(group => (
        <section className="settings-section" key={group.title}>
          <div className="settings-section-heading">
            <h2>{group.title}</h2>
            <p>{group.description}</p>
          </div>

          <div className="settings-options">
            {group.options.map(option => (
              <div className="setting-option" key={option.name}>
                <div>
                  <h3>{option.label}</h3>
                  <p>{option.detail}</p>
                </div>

                <button
                  className={`setting-toggle ${
                    settings[option.name] ? "enabled" : ""
                  }`}
                  onClick={() => toggleSetting(option.name)}
                  aria-label={`Toggle ${option.label}`}
                  aria-pressed={settings[option.name]}
                >
                  <span></span>
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}

    </div>
  );
}

export default Settings;