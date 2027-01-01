const releasesUrl = "https://github.com/UnbinderOperation/Unbinder/releases/latest";
const repositoryUrl = "https://github.com/UnbinderOperation/Unbinder";

function AppPreview() {
  return (
    <div className="app-preview" aria-label="Preview of the Unbinder desktop application">
      <div className="preview-sidebar">
        <div className="preview-brand">UNBINDER<small>ASSET EXPLORER</small></div>
        <div className="preview-nav active">Home</div>
        <div className="preview-nav">Demo Mode</div>
        <div className="preview-nav">Catalog</div>
        <div className="preview-nav">Community Catalog</div>
        <div className="preview-nav settings">Settings</div>
        <div className="preview-build">TESTING BUILD<br />v0.1.0</div>
      </div>
      <div className="preview-main">
        <div className="preview-header">
          <div><strong>UNBINDER</strong><span>Unreal Engine archive &amp; package explorer</span></div>
          <small>TESTING BUILD&nbsp; v0.1.0</small>
        </div>
        <p className="preview-intro">Browse Unreal packages, inspect assets, preview textures and explore static meshes — all from your Windows desktop.</p>
        <section className="preview-recent">
          <div className="preview-section-title">Recent Projects <span>Open Selected ↗</span></div>
          <div className="preview-project"><b>++Fortnite+Release-14.50-CL-14643651</b><small>Previously scanned project</small></div>
        </section>
        <section className="preview-config">
          <div className="preview-field"><small>GAME DIRECTORY</small><span>Select your Unreal game installation folder...</span></div>
          <div className="preview-select"><small>ENGINE VERSION</small><b>UE 4.26</b></div>
          <div className="preview-select"><small>COMPATIBILITY PROFILE</small><b>Generic Unreal Engine</b></div>
          <div className="preview-action">Browse...</div><div className="preview-action scan">Scan archives</div>
          <div className="preview-mapping"><small>PROPERTY MAPPINGS</small><span>Browse .usmap... &nbsp; Mapping Manager...</span></div>
        </section>
        <section className="preview-workspace">
          <aside><b>LIBRARY</b><small>No directory scanned</small><hr/><b>TEXTURE PREVIEW</b><div className="preview-empty"/></aside>
          <div className="preview-files">
            <div className="preview-section-title">VIRTUAL FILE INDEX <small>0 files</small></div>
            <div className="preview-table"><b>Virtual path</b><b>Type</b><b>Extension</b></div>
            <div className="preview-toolbar"><span>Open Asset</span><span>Preview selected mesh</span><span>Export textures...</span></div>
            <small>Select a .uasset or .umap file to inspect its package exports.</small>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#" aria-label="Unbinder home"><span className="brand-mark">U</span><span>UNBINDER</span></a>
        <div className="nav-links"><a href="#features">Features</a><a href="#workflow">How it works</a><a href="#downloads">Downloads</a><a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <a className="nav-download" href="#downloads">Get Unbinder <span>↗</span></a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> UNREAL ENGINE ASSET EXPLORER</div>
          <h1>Explore your<br /><span>Unreal assets.</span></h1>
          <p className="hero-description">A desktop workspace for browsing Unreal Engine archives, inspecting package contents, previewing textures and exploring supported 3D assets.</p>
          <div className="hero-actions"><a className="button button-primary" href="#downloads">Get Unbinder <span>↓</span></a><a className="button button-secondary" href={repositoryUrl} target="_blank" rel="noreferrer">View on GitHub ↗</a></div>
          <div className="platform-note">WINDOWS DESKTOP · macOS PORT IN DEVELOPMENT</div>
        </div>
        <div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><AppPreview/><div className="visual-caption"><span/> THE UNBINDER WORKSPACE</div></div>
        <div className="hero-glow"/>
      </section>

      <section className="capability-strip"><div className="shell capability-inner"><span>UNREAL ARCHIVE BROWSING</span><i/><span>PACKAGE INSPECTION</span><i/><span>TEXTURE PREVIEWS</span><i/><span>STATIC MESH VIEWER</span></div></section>

      <section className="section shell" id="features">
        <div className="section-kicker">BUILT FOR ASSET EXPLORATION</div>
        <div className="section-heading"><h2>One workspace.<br/><span>More ways to explore.</span></h2><p>Unbinder brings key asset-browsing and inspection tools together in a desktop application built around Unreal Engine content.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-number">01</div><div className="feature-icon">▤</div><h3>Archive browsing</h3><p>Scan supported game directories and browse discovered package files through a searchable virtual file index.</p><span>FIND CONTENT</span></article>
          <article className="feature-card"><div className="feature-number">02</div><div className="feature-icon">⌕</div><h3>Package inspection</h3><p>Inspect Unreal package exports and metadata to understand what a package contains.</p><span>INSPECT PACKAGES</span></article>
          <article className="feature-card"><div className="feature-number">03</div><div className="feature-icon">◇</div><h3>Asset previews</h3><p>Preview supported textures and static meshes inside the desktop application.</p><span>PREVIEW ASSETS</span></article>
          <article className="feature-card"><div className="feature-number">04</div><div className="feature-icon">⌘</div><h3>Mapping manager</h3><p>Manage .usmap files used when inspecting packages that rely on unversioned properties.</p><span>MANAGE MAPPINGS</span></article>
          <article className="feature-card"><div className="feature-number">05</div><div className="feature-icon">▧</div><h3>Community Catalog</h3><p>Browse the community catalog and explore shared asset submissions.</p><span>DISCOVER</span></article>
          <article className="feature-card"><div className="feature-number">06</div><div className="feature-icon">◷</div><h3>Recent projects</h3><p>Return to previously scanned project directories from the home dashboard.</p><span>KEEP YOUR FLOW</span></article>
        </div>
      </section>

      <section className="workflow-section" id="workflow"><div className="shell workflow-inner"><div><div className="section-kicker">A CLEAR WORKFLOW</div><h2>From game folder<br/><span>to asset details.</span></h2><p>Choose a game directory, select an engine version and compatibility profile, then scan archives to populate the virtual file index.</p></div><div className="workflow-steps"><div><b>01</b><span><strong>Select a directory</strong><small>Point Unbinder to a supported Unreal game installation.</small></span></div><div><b>02</b><span><strong>Configure compatibility</strong><small>Choose the engine version and a suitable profile or mapping file.</small></span></div><div><b>03</b><span><strong>Explore packages</strong><small>Browse files, inspect package details and preview supported assets.</small></span></div></div></div></section>

      <section className="download-section" id="downloads"><div className="shell download-inner"><div><div className="section-kicker">GET STARTED</div><h2>Open up your<br/><span>asset library.</span></h2><p>Get the latest available Unbinder build from the official GitHub Releases page. Platform availability is shown below.</p></div><div className="download-panel"><div className="download-row"><div className="platform-icon">⊞</div><div className="platform-copy"><strong>Windows</strong><span>Desktop application</span></div><a href={releasesUrl} target="_blank" rel="noreferrer">View releases ↗</a></div><div className="download-divider"/><div className="download-row"><div className="platform-icon apple">●</div><div className="platform-copy"><strong>macOS</strong><span>Avalonia port in development</span></div><span className="coming-soon">IN DEVELOPMENT</span></div><a className="all-releases" href={releasesUrl} target="_blank" rel="noreferrer">Browse official releases on GitHub <span>↗</span></a></div></div></section>

      <footer className="footer shell"><a className="brand" href="#"><span className="brand-mark">U</span><span>UNBINDER</span></a><span>© {new Date().getFullYear()} UnbinderOperation</span><div><a href={repositoryUrl} target="_blank" rel="noreferrer">GitHub</a><a href={releasesUrl} target="_blank" rel="noreferrer">Releases</a></div></footer>
    </main>
  );
}
