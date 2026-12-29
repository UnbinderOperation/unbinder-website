const releasesUrl = "https://github.com/UnbinderOperation/Unbinder/releases/latest";
const repositoryUrl = "https://github.com/UnbinderOperation/Unbinder";

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#" aria-label="Unbinder home">
          <span className="brand-mark">U</span>
          <span>unbinder</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#downloads">Downloads</a>
          <a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <a className="nav-download" href="#downloads">Get Unbinder <span>↗</span></a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> DESKTOP ASSET EXPLORER</div>
          <h1>Your 3D assets.<br /><span>Under control.</span></h1>
          <p className="hero-description">
            Discover, organize, and inspect your 3D assets in one focused desktop workspace.
            Built for creators who want their libraries to stay organized.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#downloads">Download Unbinder <span>↓</span></a>
            <a className="button button-secondary" href={repositoryUrl} target="_blank" rel="noreferrer">Explore on GitHub ↗</a>
          </div>
          <div className="platform-note">Available for Windows · macOS port in development</div>
        </div>

        <div className="product-art" aria-label="Abstract preview of the Unbinder desktop interface">
          <div className="art-glow" />
          <div className="app-window">
            <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>UNBINDER / ASSET EXPLORER</span><b>● ● ●</b></div>
            <div className="window-body">
              <aside className="mock-sidebar">
                <div className="mock-logo"><span>U</span> UNBINDER</div>
                <div className="mock-nav active">⌂ &nbsp; Home</div>
                <div className="mock-nav">◈ &nbsp; Demo Mode</div>
                <div className="mock-nav">▦ &nbsp; Asset Catalog</div>
                <div className="mock-nav">◎ &nbsp; Community</div>
                <div className="mock-nav">⚙ &nbsp; Settings</div>
                <div className="mock-sidebar-bottom">LIBRARY STATUS<br /><strong>Ready to explore</strong></div>
              </aside>
              <div className="mock-content">
                <div className="mock-heading">Asset workspace <span>● Ready</span></div>
                <div className="mock-subheading">Your library, all in one place.</div>
                <div className="mock-cards">
                  <div className="mock-card"><div className="cube cube-one">◆</div><small>3D MODEL</small><strong>Asset One</strong></div>
                  <div className="mock-card"><div className="cube cube-two">⬡</div><small>3D MODEL</small><strong>Asset Two</strong></div>
                  <div className="mock-card"><div className="cube cube-three">◇</div><small>3D MODEL</small><strong>Asset Three</strong></div>
                </div>
                <div className="mock-panel"><div><b>Library overview</b><span>Recently opened assets</span></div><div className="mock-line"><i /><i /><i /></div></div>
              </div>
            </div>
          </div>
          <div className="floating-tag"><span /> Built for 3D workflows</div>
        </div>
        <div className="hero-grid" />
      </section>

      <section className="trust-strip">
        <div className="shell trust-inner"><span>ONE WORKSPACE</span><i /> <span>LOCAL ASSET LIBRARY</span><i /> <span>COMMUNITY CATALOG</span><i /> <span>WINDOWS & macOS</span></div>
      </section>

      <section className="section shell" id="features">
        <div className="section-kicker">WHY UNBINDER</div>
        <div className="section-heading"><h2>Less searching.<br /><span>More creating.</span></h2><p>A dedicated home for your 3D asset workflow, with tools designed to make browsing and managing a library straightforward.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon">▦</div><h3>Asset library</h3><p>Keep your local 3D assets organized and easier to find with search and categories.</p><span>01 / ORGANIZE</span></article>
          <article className="feature-card"><div className="feature-icon">◇</div><h3>3D inspection</h3><p>Inspect supported models and get a closer look at assets before using them.</p><span>02 / INSPECT</span></article>
          <article className="feature-card"><div className="feature-icon">◎</div><h3>Community Catalog</h3><p>Discover community-shared assets and explore creator submissions as the catalog develops.</p><span>03 / DISCOVER</span></article>
        </div>
      </section>

      <section className="download-section" id="downloads">
        <div className="shell download-inner">
          <div><div className="section-kicker">GET STARTED</div><h2>Make room for<br /><span>better workflows.</span></h2><p>Download Unbinder from the official GitHub Releases page. Choose a build that matches your platform.</p></div>
          <div className="download-panel">
            <div className="download-row"><div className="platform-icon">⊞</div><div className="platform-copy"><strong>Windows</strong><span>Desktop application</span></div><a href={releasesUrl} target="_blank" rel="noreferrer">View releases ↗</a></div>
            <div className="download-divider" />
            <div className="download-row"><div className="platform-icon apple">●</div><div className="platform-copy"><strong>macOS</strong><span>Port in development</span></div><span className="coming-soon">COMING SOON</span></div>
            <a className="all-releases" href={releasesUrl} target="_blank" rel="noreferrer">Browse all releases on GitHub <span>↗</span></a>
          </div>
        </div>
      </section>

      <footer className="footer shell"><a className="brand" href="#"><span className="brand-mark">U</span><span>unbinder</span></a><span>© {new Date().getFullYear()} UnbinderOperation</span><div><a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub</a><a href={releasesUrl} target="_blank" rel="noreferrer">Releases</a></div></footer>
    </main>
  );
}
