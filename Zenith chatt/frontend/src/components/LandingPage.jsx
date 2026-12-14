import "./landing.css";

const features = [
  {
    icon: "fa-bolt",
    title: "Instant Messaging",
    description:
      "Messages arrive in real time, so your conversations keep moving without the refresh.",
  },
  {
    icon: "fa-comments",
    title: "Smart Rooms & Direct Chats",
    description:
      "Bring a team together in a room or keep a one-to-one conversation focused.",
  },
  {
    icon: "fa-gauge-high",
    title: "Built for Speed",
    description:
      "A clean, lightweight experience keeps the people and conversations you need close.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <a className="landing-brand" href="/" aria-label="NexusApp home">
          <span className="landing-brand-mark" aria-hidden="true">
            <i className="fa-solid fa-bolt"></i>
          </span>
          <span>Nexus<span className="landing-brand-accent">App</span></span>
        </a>

        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#security">Security</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="landing-nav-actions">
          <a className="landing-sign-in" href="/login">Sign in</a>
          <a className="landing-button landing-button-small" href="/register">
            Get Started
          </a>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow">
              <span className="landing-eyebrow-dot" aria-hidden="true"></span>
              YOUR TEAM, IN SYNC
            </div>
            <h1>Real-Time Chat,<br /><span>Zero Friction</span></h1>
            <p className="landing-hero-description">
              Make space for better conversations. NexusApp brings your team
              together with fast, focused messaging that just works.
            </p>
            <div className="landing-hero-actions">
              <a className="landing-button" href="/register">
                Start Chatting Free <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </a>
              <a className="landing-secondary-button" href="/login">Sign in</a>
            </div>
            <div className="landing-social-proof">
              <span className="landing-proof-avatars" aria-hidden="true">
                <span>J</span><span>M</span><span>A</span><span>K</span>
              </span>
              <span>Good conversations start here.</span>
            </div>
          </div>

          <div className="landing-preview-wrap" aria-label="NexusApp chat preview">
            <div className="landing-preview-glow" aria-hidden="true"></div>
            <div className="landing-chat-preview">
              <aside className="preview-sidebar">
                <div className="preview-sidebar-brand">
                  <span className="preview-mini-mark"><i className="fa-solid fa-bolt" aria-hidden="true"></i></span>
                  <strong>NexusApp</strong>
                </div>
                <p className="preview-section-title">WORKSPACE</p>
                <div className="preview-room preview-room-active">
                  <span>#</span> general <i className="fa-solid fa-circle" aria-hidden="true"></i>
                </div>
                <div className="preview-room"><span>#</span> development</div>
                <p className="preview-section-title preview-direct-title">DIRECT MESSAGES</p>
                <div className="preview-person"><span className="preview-avatar avatar-mint">S</span> Sam Rivera <i></i></div>
                <div className="preview-person"><span className="preview-avatar avatar-lilac">J</span> Jordan Lee <i></i></div>
              </aside>
              <div className="preview-conversation">
                <div className="preview-chat-header">
                  <div><strong><span>#</span> general</strong><small>12 members · 4 online</small></div>
                  <button type="button" aria-label="More room options"><i className="fa-solid fa-ellipsis" aria-hidden="true"></i></button>
                </div>
                <div className="preview-messages">
                  <div className="preview-message">
                    <span className="preview-avatar avatar-lilac">J</span>
                    <div><div className="preview-message-meta"><b>Jordan Lee</b><time>10:42 AM</time></div><p>Morning team! Ready for the big launch? 🚀</p></div>
                  </div>
                  <div className="preview-message">
                    <span className="preview-avatar avatar-peach">M</span>
                    <div><div className="preview-message-meta"><b>Morgan Chen</b><time>10:43 AM</time></div><p>Everything is looking good on my end.</p></div>
                  </div>
                  <div className="preview-message preview-message-self">
                    <span className="preview-avatar avatar-mint">Y</span>
                    <div><div className="preview-message-meta"><b>You</b><time>10:44 AM</time></div><p>Awesome! We're all set. Let's do this ✨</p></div>
                  </div>
                  <div className="preview-typing"><span></span><span></span><span></span> Sam is typing</div>
                </div>
                <div className="preview-composer">
                  <span>Message #general</span>
                  <span className="preview-composer-icons"><i className="fa-regular fa-face-smile" aria-hidden="true"></i><i className="fa-solid fa-paper-plane" aria-hidden="true"></i></span>
                </div>
              </div>
            </div>
            <div className="preview-live-badge"><span></span> Live conversations</div>
          </div>
        </section>

        <section className="landing-features landing-section" id="features">
          <div className="landing-section-heading">
            <span className="landing-section-kicker">MADE FOR YOUR FLOW</span>
            <h2>Everything clicks into place.</h2>
            <p>Less noise, more meaningful connection.</p>
          </div>
          <div className="landing-feature-grid">
            {features.map((feature) => (
              <article className="landing-feature-card" key={feature.title}>
                <span className="landing-feature-icon" aria-hidden="true">
                  <i className={`fa-solid ${feature.icon}`}></i>
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-info-row" id="security">
          <div className="landing-info-icon"><i className="fa-solid fa-shield-halved" aria-hidden="true"></i></div>
          <div><h2>Conversations stay yours.</h2><p>Your workspace is designed with privacy in mind, so your team can focus on the conversation.</p></div>
          <a href="/register">Join NexusApp <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </section>

        <section className="landing-how landing-section" id="how-it-works">
          <div className="landing-section-heading">
            <span className="landing-section-kicker">UP AND RUNNING IN NO TIME</span>
            <h2>Good chats start in a few clicks.</h2>
          </div>
          <div className="landing-steps">
            <div><span>01</span><h3>Create your account</h3><p>Set up your space and invite your people.</p></div>
            <div><span>02</span><h3>Find your room</h3><p>Join a team room or start a direct chat.</p></div>
            <div><span>03</span><h3>Get talking</h3><p>Share ideas and keep the momentum going.</p></div>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <a className="landing-brand" href="/" aria-label="NexusApp home">
          <span className="landing-brand-mark" aria-hidden="true"><i className="fa-solid fa-bolt"></i></span>
          <span>Nexus<span className="landing-brand-accent">App</span></span>
        </a>
        <span>Better conversations, together.</span>
        <a href="/login">Sign in</a>
      </footer>
    </div>
  );
}
