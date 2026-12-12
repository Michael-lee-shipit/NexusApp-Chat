import { useEffect } from "react";
import { initDashboard } from "../../js/dashboard.js";

export default function DashboardPage() {
  useEffect(() => {
    initDashboard();
  }, []);

  return (
    <div id="app-container" className="app-wrapper">
      <header className="app-topbar">
        <div className="sidebar-menu">
          <button
            id="sidebar-menu-btn"
            className="sidebar-menu-toggle"
            type="button"
            title="Open menu"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="sidebar-actions"
          >
            <i className="fa-solid fa-bars" aria-hidden="true"></i>
          </button>
          <div className="sidebar-actions" id="sidebar-actions">
            <div className="drawer-profile">
              <div className="drawer-profile-identity">
                <img id="drawer-avatar" alt="" />
                <div className="drawer-profile-copy">
                  <strong id="drawer-display-name"></strong>
                  <span id="drawer-username"></span>
                </div>
              </div>
              <div className="drawer-status-control" id="drawer-status-control">
                <button
                  className="drawer-status-toggle"
                  id="drawer-status-toggle"
                  type="button"
                  aria-label="Toggle account options"
                  aria-expanded="false"
                  aria-controls="drawer-status-menu"
                >
                  <i
                    className="fa-solid fa-chevron-down status-chevron"
                    aria-hidden="true"
                  ></i>
                </button>
                <div
                  className="drawer-status-menu"
                  id="drawer-status-menu"
                  aria-hidden="true"
                >
                  <button
                    id="add-account-btn"
                    className="drawer-add-account"
                    type="button"
                  >
                    <i className="fa-solid fa-user-plus" aria-hidden="true"></i>
                    <span>Add Account</span>
                  </button>
                </div>
              </div>
            </div>
            <button id="my-profile-btn" type="button">
              <i className="fa-solid fa-user" aria-hidden="true"></i>
              <span>My Profile</span>
            </button>
            <button id="new-group-btn" type="button">
              <i className="fa-solid fa-users" aria-hidden="true"></i>
              <span>New Group</span>
            </button>
            <button id="new-channel-btn" type="button">
              <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
              <span>New channel</span>
            </button>
            <button id="contacts-btn" type="button">
              <i className="fa-solid fa-address-book" aria-hidden="true"></i>
              <span>Contact</span>
            </button>
            <button id="call-btn" type="button">
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              <span>Call</span>
            </button>
            <button id="settings-link-btn" type="button" title="Settings">
              <i className="fa-solid fa-gear" aria-hidden="true"></i>
              <span>Settings</span>
            </button>
            <label className="drawer-theme-toggle" htmlFor="dark-mode-toggle">
              <span>
                <i className="fa-solid fa-moon" aria-hidden="true"></i>Dark Mode
              </span>
              <input
                id="dark-mode-toggle"
                type="checkbox"
                role="switch"
                aria-label="Dark Mode"
              />
            </label>
            <button id="new-room-btn" title="Create Room" type="button">
              <i className="fa-solid fa-plus" aria-hidden="true"></i>
              <span>New chat</span>
            </button>
            <button id="logout-btn" title="Log Out" type="button">
              <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
              <span>Log out</span>
            </button>
          </div>
        </div>
        <div className="sidebar-brand" aria-label="NexusApp">
          <span>NexusApp</span>
        </div>
        <div className="search-bar">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input
            id="chat-search"
            type="search"
            placeholder="Search chats"
            aria-label="Search chats"
            autoComplete="off"
          />
        </div>
        <div className="topbar-actions">
          <button
            id="topbar-theme-toggle"
            type="button"
            className="topbar-icon-btn topbar-theme-btn"
            title="Switch to light mode"
            aria-label="Switch to light mode"
            aria-pressed="true"
          >
            <i className="fa-solid fa-moon" aria-hidden="true"></i>
          </button>
          <div className="topbar-menu-wrap" id="topbar-menu-wrap">
            <button
              id="topbar-more-btn"
              type="button"
              className="topbar-icon-btn"
              title="More options"
              aria-label="More options"
              aria-expanded="false"
              aria-controls="topbar-more-menu"
            >
              <i
                className="fa-solid fa-ellipsis-vertical"
                aria-hidden="true"
              ></i>
            </button>
            <div
              className="topbar-more-menu"
              id="topbar-more-menu"
              role="menu"
              aria-label="More options"
              aria-hidden="true"
            >
              <button
                type="button"
                role="menuitem"
                data-topbar-action="new-chat"
              >
                <i
                  className="fa-regular fa-pen-to-square"
                  aria-hidden="true"
                ></i>
                <span>New chat</span>
              </button>
              <button
                type="button"
                role="menuitem"
                data-topbar-action="linked-devices"
              >
                <i className="fa-solid fa-laptop" aria-hidden="true"></i>
                <span>Linked devices</span>
              </button>
              <button
                type="button"
                role="menuitem"
                data-topbar-action="starred"
              >
                <i className="fa-regular fa-star" aria-hidden="true"></i>
                <span>Starred</span>
              </button>
              <button
                type="button"
                role="menuitem"
                data-topbar-action="read-all"
              >
                <i className="fa-solid fa-check-double" aria-hidden="true"></i>
                <span>Read all</span>
              </button>
              <button
                type="button"
                role="menuitem"
                data-topbar-action="settings"
              >
                <i className="fa-solid fa-gear" aria-hidden="true"></i>
                <span>Settings</span>
              </button>
              <button
                type="button"
                role="menuitem"
                data-topbar-action="logout"
              >
                <i
                  className="fa-solid fa-right-from-bracket"
                  aria-hidden="true"
                ></i>
                <span>Log out</span>
              </button>
            </div>
          </div>
          <button
            type="button"
            className="topbar-icon-btn"
            title="Notifications"
            aria-label="Notifications"
          >
            <i className="fa-regular fa-bell" aria-hidden="true"></i>
          </button>
        </div>
      </header>

      <aside className="sidebar">
        <div className="rooms-list-container">
          <h4>Conversations</h4>
          <ul id="rooms-list" aria-label="Conversations"></ul>
        </div>
        <div className="archive-section">
          <button id="toggle-archive-view" className="btn-text" type="button">
            <i className="fa-solid fa-box-archive"></i>
            <span id="archive-toggle-text">View Archived Rooms</span>
          </button>
        </div>
      </aside>

      <main className="chat-main empty-state" id="chat-main">
        <header className="chat-header">
          <button
            id="back-to-chats-btn"
            className="back-to-chats-btn"
            type="button"
            title="Back to chats"
            aria-label="Back to chats"
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
          </button>
          <div className="active-room-info">
            <h3 id="active-room-name">Select a Room</h3>
            <span
              id="active-room-status"
              className="connection-status"
              data-state="disconnected"
              role="status"
            >
              <span className="connection-status-dot" aria-hidden="true"></span>
              <span id="active-room-status-text">Not connected</span>
            </span>
          </div>
          <div
            className="chat-header-actions"
            role="group"
            aria-label="Room actions"
          >
            <button
              id="archive-room-btn"
              type="button"
              title="Archive / Unarchive Room"
            >
              <i className="fa-solid fa-box-archive"></i>
            </button>
            <button type="button" title="Voice Call">
              <i className="fa-solid fa-phone"></i>
            </button>
            <button type="button" title="Video Call">
              <i className="fa-solid fa-video"></i>
            </button>
          </div>
        </header>

        <div id="chat-messages" className="chat-messages-feed"></div>
        <div className="empty-chat-state" id="empty-chat-state" role="status">
          <span>Select a chat to start messaging</span>
        </div>

        <footer className="chat-input-footer">
          <form id="message-form">
            <div className="composer-field" id="composer-field">
              <button
                type="button"
                className="attach-btn"
                title="Attach File"
                aria-label="Attach file"
              >
                <i className="fa-solid fa-paperclip" aria-hidden="true"></i>
              </button>
              <textarea
                id="message-input"
                placeholder="Type a message..."
                rows="1"
                aria-label="Message"
                required
              ></textarea>
              <div
                id="recording-indicator"
                className="recording-indicator"
                role="status"
                aria-live="polite"
                hidden
              >
                <span className="recording-visualizer" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <time id="recording-timer">00:00</time>
                <span className="recording-label">Recording voice note</span>
              </div>
              <div id="voice-note-preview" className="voice-clip-preview" hidden>
                <audio
                  id="voice-note-audio"
                  controls
                  aria-label="Recorded voice note"
                ></audio>
                <span className="voice-clip-label">Voice note attached</span>
                <button
                  type="button"
                  id="discard-voice-note"
                  aria-label="Discard voice note"
                  title="Discard recording"
                >
                  <i className="fa-solid fa-trash" aria-hidden="true"></i>
                </button>
              </div>
              <div className="composer-actions">
                <button
                  type="button"
                  className="composer-action-btn"
                  id="emoji-picker-btn"
                  title="Choose emoji"
                  aria-label="Choose emoji"
                  aria-expanded="false"
                  aria-controls="emoji-picker"
                >
                  <i
                    className="fa-regular fa-face-smile"
                    aria-hidden="true"
                  ></i>
                </button>
                <button
                  type="button"
                  className="composer-action-btn"
                  id="camera-picker-btn"
                  title="Choose a photo"
                  aria-label="Choose a photo"
                >
                  <i className="fa-solid fa-camera" aria-hidden="true"></i>
                </button>
                <input
                  id="camera-picker-input"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                />
                <button
                  type="button"
                  className="composer-action-btn desktop-voice-btn"
                  id="voice-note-btn"
                  title="Record voice note"
                  aria-label="Record voice note"
                  aria-pressed="false"
                >
                  <i
                    className="fa-solid fa-microphone"
                    aria-hidden="true"
                  ></i>
                </button>
              </div>
              <div
                className="emoji-picker"
                id="emoji-picker"
                role="dialog"
                aria-label="Choose an emoji"
                hidden
              >
                <label className="emoji-search">
                  <i
                    className="fa-solid fa-magnifying-glass"
                    aria-hidden="true"
                  ></i>
                  <input
                    id="emoji-search"
                    type="search"
                    placeholder="Search emoji"
                    aria-label="Search emoji"
                    autoComplete="off"
                  />
                  <kbd>ESC</kbd>
                </label>
                <nav
                  className="emoji-picker-categories"
                  id="emoji-picker-categories"
                  aria-label="Emoji categories"
                ></nav>
                <div
                  className="emoji-picker-grid"
                  id="emoji-picker-grid"
                  role="list"
                  aria-label="Emoji results"
                ></div>
                <p className="emoji-picker-empty" id="emoji-picker-empty" hidden>
                  No emoji found. Try another search.
                </p>
              </div>
            </div>
            <button
              type="submit"
              className="send-btn desktop-send-btn"
              title="Send Message"
              aria-label="Send message"
            >
              <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              className="mobile-action-btn"
              id="mobile-composer-action"
              title="Record voice note"
              aria-label="Record voice note"
            >
              <i className="fa-solid fa-microphone" aria-hidden="true"></i>
            </button>
          </form>
          <p
            id="composer-status"
            className="composer-status"
            role="status"
            aria-live="polite"
          ></p>
        </footer>
      </main>
    </div>
  );
}
