import { useEffect, useState } from "react";

export default function SettingsPage() {
  const username = localStorage.getItem("username");
  const [avatarSeed, setAvatarSeed] = useState(
    localStorage.getItem("avatar_seed") || username || "",
  );

  useEffect(() => {
    if (!username) window.location.href = "/login";
  }, [username]);

  if (!username) return null;

  function saveSettings(event) {
    event.preventDefault();
    const newSeed = avatarSeed.trim();
    if (!newSeed) return;

    localStorage.setItem("avatar_seed", newSeed);
    window.alert("Settings saved successfully!");
    window.location.href = "/dashboard";
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="brand-header">
          <div className="logo-badge">
            <i className="fa-solid fa-gear" aria-hidden="true"></i>
          </div>
          <h2>Account Settings</h2>
        </div>

        <form className="form-section" onSubmit={saveSettings}>
          <h3>NexusApp Profile</h3>
          <p className="subtitle">Customize your preferences</p>

          <div className="setting-group">
            <label htmlFor="settings-username">Username</label>
            <input
              type="text"
              id="settings-username"
              value={username}
              readOnly
            />
          </div>

          <div className="setting-group">
            <label htmlFor="settings-avatar-seed">Avatar Seed (DiceBear)</label>
            <input
              type="text"
              id="settings-avatar-seed"
              placeholder="Enter custom seed..."
              value={avatarSeed}
              onChange={(event) => setAvatarSeed(event.target.value)}
            />
          </div>

          <button id="save-settings" className="btn-primary" type="submit">
            Save Changes
          </button>
          <button
            id="back-to-chat"
            className="btn-secondary"
            style={{ width: "100%", marginTop: 10 }}
            type="button"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
          >
            Back to Chat
          </button>
        </form>
      </div>
    </div>
  );
}
