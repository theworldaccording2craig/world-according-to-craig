<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>The World According to Craig | Real Talk. Real Change.</title>
  <meta name="description" content="The official podcast website for The World According to Craig — real conversations on growth, fatherhood, mental health, leadership, culture, and breaking cycles." />
  <meta name="keywords" content="The World According to Craig, Craig Stanley, podcast, real talk, personal growth, mental health, leadership, breaking cycles" />
  <meta property="og:title" content="The World According to Craig" />
  <meta property="og:description" content="Real Talk. Real Change. A podcast about life, growth, family, leadership, culture, and legacy." />
  <meta property="og:image" content="assets/banner.png" />
  <link rel="icon" href="assets/watermark.png" />
  <link rel="manifest" href="manifest.webmanifest" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="cursor"></div>
  <header class="site-header" id="top">
    <a class="brand" href="#top"><img src="assets/watermark.png" alt="The World According to Craig logo"><span>The World According to Craig</span></a>
    <button class="menu-toggle" aria-label="Open menu">☰</button>
    <nav class="nav">
      <a href="#episodes">Episodes</a><a href="#about">About</a><a href="#topics">Vibe</a><a href="#sponsors">Sponsors</a><a href="#contact">Contact</a>
      <button id="themeToggle" class="ghost">Dark/Light</button>
    </nav>
  </header>

  <main>
    <section class="hero">
      <img class="hero-bg" src="assets/banner.png" alt="Podcast studio banner artwork" />
      <div class="hero-overlay"></div>
      <div class="hero-content reveal">
        <p class="eyebrow">Podcast • Real Talk • Real Change</p>
        <h1>The World According to Craig</h1>
        <p class="lead">Honest conversations about growth, mental health, fatherhood, leadership, culture, and building a legacy that means something.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#episodes">Listen Now</a>
          <a class="btn secondary" href="#newsletter">Join the World</a>
        </div>
        <div class="stats"><span><b>5</b> Core Tags</span><span><b>Real</b> Stories</span><span><b>Craig</b> Unfiltered</span></div>
      </div>
    </section>

    <section class="player-card reveal" aria-label="Featured episode player">
      <img src="assets/watermark.png" alt="Podcast logo">
      <div class="player-info"><p class="eyebrow">Featured Episode</p><h2>The Loneliest Generation Isn't the Oldest—It's Ours</h2><p>Real talk on connection, isolation, and why being surrounded by people does not always mean being seen.</p></div>
      <button class="play" id="playBtn">▶</button>
      <div class="progress"><span></span></div>
    </section>

    <section id="topics" class="section reveal">
      <p class="eyebrow">The Overall Vibe</p><h2>Top 5 Tags</h2>
      <div class="tag-grid">
        <article><span>🎙️</span><h3>Real Talk</h3><p>No pretending. No fake perfect life. Just honest conversations.</p></article>
        <article><span>🌱</span><h3>Personal Growth</h3><p>Lessons from setbacks, fatherhood, school, work, and life.</p></article>
        <article><span>🧠</span><h3>Mental Health</h3><p>Space for healing, resilience, and conversations people avoid.</p></article>
        <article><span>🛡️</span><h3>Leadership</h3><p>Leading family, self, community, and legacy with purpose.</p></article>
        <article><span>🏛️</span><h3>Breaking Cycles</h3><p>Changing old patterns and building something stronger.</p></article>
      </div>
    </section>

    <section id="episodes" class="section reveal">
      <div class="section-head"><div><p class="eyebrow">Episodes</p><h2>Latest From Craig's World</h2></div><input id="episodeSearch" type="search" placeholder="Search episodes..." /></div>
      <div class="filters"><button data-filter="all" class="active">All</button><button data-filter="Growth">Growth</button><button data-filter="Family">Family</button><button data-filter="Culture">Culture</button><button data-filter="Mental Health">Mental Health</button></div>
      <div class="episode-grid" id="episodeGrid"></div>
    </section>

    <section id="about" class="split section reveal">
      <div><p class="eyebrow">About the Show</p><h2>Real life. Real lessons. Real change.</h2><p>The World According to Craig blends personal storytelling, social work perspective, fatherhood, veteran-minded leadership, and pop-culture energy into conversations that feel like a barbershop, classroom, therapy couch, and family table all at once.</p><p class="quote">“Stay sharp. Stay seen. Keep your mind open and your dreams supreme.”</p></div>
      <div class="about-card"><img src="assets/watermark.png" alt="Podcast logo"><h3>Brand Promise</h3><p>Every episode should make listeners think, feel, laugh, reflect, or move different.</p></div>
    </section>

    <section id="sponsors" class="section reveal">
      <p class="eyebrow">Partners</p><h2>Sponsor Spotlight</h2>
      <div class="sponsor-grid"><article><h3>Big Fork Brands</h3><p>Flavor that fits real life conversations.</p><a href="#contact">Sponsor an episode</a></article><article><h3>HyperNatural</h3><p>Modern comfort with Hyper-Cool Jade® style.</p><p class="promo">Promo Code: CRAIG26</p></article></div>
    </section>

    <section id="newsletter" class="newsletter reveal">
      <h2>Join Craig's World</h2><p>Get episode drops, behind-the-scenes updates, and real-talk reflections.</p>
      <form id="newsletterForm"><input type="email" placeholder="Email address" required><button class="btn primary">Subscribe</button></form><p id="formMsg" class="form-msg"></p>
    </section>

    <section id="contact" class="section contact reveal">
      <p class="eyebrow">Booking & Contact</p><h2>Bring Craig to the conversation.</h2>
      <form id="contactForm"><input placeholder="Name" required><input type="email" placeholder="Email" required><select><option>Guest Inquiry</option><option>Sponsorship</option><option>Topic Suggestion</option><option>Media Request</option></select><textarea placeholder="Message" required></textarea><button class="btn primary">Send Message</button></form>
    </section>
  </main>

  <button class="to-top" aria-label="Back to top">↑</button>
  <footer><img src="assets/watermark.png" alt="Logo"><p>© <span id="year"></span> The World According to Craig. Real Talk. Real Change.</p></footer>
  <script src="script.js"></script>
</body>
</html>
