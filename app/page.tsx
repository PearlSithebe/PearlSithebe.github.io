const projects = [
  {
    number: "01",
    sector: "Automotive",
    title: "Make the launch impossible to miss.",
    description:
      "High-impact campaign pages that bring a vehicle story to life and move from reveal to enquiry without losing momentum.",
    services: "Campaign platforms · Motion-led web",
    art: "automotive",
  },
  {
    number: "02",
    sector: "Wealth & advisory",
    title: "Make the complex feel clear.",
    description:
      "Digital experiences that help people find their way through financial decisions, with clarity at every step.",
    services: "Digital experiences · Client journeys",
    art: "wealth",
  },
  {
    number: "03",
    sector: "Beauty & skincare",
    title: "Give every detail its moment.",
    description:
      "Thoughtful product storytelling for brands with a point of view, from the first scroll to the final detail.",
    services: "Brand storytelling · Product launches",
    art: "beauty",
  },
  {
    number: "04",
    sector: "Retail",
    title: "Turn discovery into desire.",
    description:
      "Flexible campaign and commerce experiences designed to make browsing feel effortless across every screen.",
    services: "Commerce · Campaign systems",
    art: "retail",
  },
];

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 20 20"
      className="arrow-icon"
    >
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 20 20"
      className="arrow-icon"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function ProjectArtwork({ art }: { art: string }) {
  if (art === "automotive") {
    return (
      <div className="project-art project-art--automotive" aria-hidden="true">
        <div className="road-grid" />
        <span className="art-index">CAMPAIGN / 01</span>
        <span className="art-display-word">DRIVE</span>
        <svg className="car-line" viewBox="0 0 500 170" fill="none">
          <path
            d="m51 111 19-38c8-16 20-26 40-30l94-20c23-5 44-1 63 13l46 34 71 8c14 2 24 11 29 24l12 29H48l3-20Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="m119 43-30 60h265l-76-58c-14-10-29-15-47-11l-112 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M83 106h325M147 107l-19 27m213-27 21 27" stroke="currentColor" />
          <circle cx="127" cy="137" r="20" fill="#171715" stroke="currentColor" strokeWidth="2" />
          <circle cx="363" cy="137" r="20" fill="#171715" stroke="currentColor" strokeWidth="2" />
          <circle cx="127" cy="137" r="6" stroke="currentColor" />
          <circle cx="363" cy="137" r="6" stroke="currentColor" />
        </svg>
        <span className="art-caption">A new point of view.</span>
        <span className="art-vertical">ENGINEERED TO MOVE</span>
      </div>
    );
  }

  if (art === "wealth") {
    return (
      <div className="project-art project-art--wealth" aria-hidden="true">
        <div className="wealth-window">
          <div className="wealth-window__top">
            <span className="tiny-mark" />
            <span>YOUR FINANCIAL PICTURE</span>
            <span className="wealth-window__menu">•••</span>
          </div>
          <div className="wealth-window__body">
            <div className="wealth-window__copy">
              <span className="micro-label">A CLEARER VIEW</span>
              <span className="wealth-heading">Plan with<br />perspective.</span>
              <span className="wealth-link">Explore your plan <b>↗</b></span>
            </div>
            <svg className="wealth-chart" viewBox="0 0 300 180" fill="none">
              <path d="M0 151h300M0 104h300M0 57h300" stroke="currentColor" strokeOpacity=".14" />
              <path d="M8 135c28-14 40-8 58-26s36 6 54-5 31-37 50-26 39-2 53-19 28-8 40-21 22-4 31-18" stroke="#997d42" strokeWidth="3" />
              <path d="M8 135c28-14 40-8 58-26s36 6 54-5 31-37 50-26 39-2 53-19 28-8 40-21 22-4 31-18v131H8V135Z" fill="url(#chart-fill)" />
              <defs>
                <linearGradient id="chart-fill" x1="150" y1="20" x2="150" y2="151" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#997d42" stopOpacity=".22" />
                  <stop offset="1" stopColor="#997d42" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="wealth-window__foot"><span>Made for real conversations</span><span>↗</span></div>
        </div>
        <span className="art-index">ADVISORY / MADE HUMAN</span>
      </div>
    );
  }

  if (art === "beauty") {
    return (
      <div className="project-art project-art--beauty" aria-hidden="true">
        <span className="art-index">THE DAILY RITUAL</span>
        <div className="beauty-orbit beauty-orbit--one" />
        <div className="beauty-orbit beauty-orbit--two" />
        <div className="beauty-bottle">
          <div className="beauty-bottle__cap" />
          <div className="beauty-bottle__label"><span>FORM / 01</span><b>skin,<br />in balance.</b><i>DAILY ESSENCE</i></div>
        </div>
        <span className="beauty-side-note">A LITTLE MORE YOU, EVERY DAY</span>
        <span className="beauty-stamp">RITUAL<br />NO. 01</span>
      </div>
    );
  }

  return (
    <div className="project-art project-art--retail" aria-hidden="true">
      <div className="retail-topline"><span>OBJECTS FOR EVERY DAY</span><span>SPRING / EDIT</span></div>
      <div className="retail-headline">Find your<br /><i>everyday</i> good.</div>
      <div className="retail-products">
        <div className="retail-product retail-product--one"><span className="product-shape product-shape--bag" /><span>THE EVERYDAY TOTE</span></div>
        <div className="retail-product retail-product--two"><span className="product-shape product-shape--vase" /><span>STUDIO OBJECT 02</span></div>
        <div className="retail-product retail-product--three"><span className="product-shape product-shape--shoe" /><span>WEEKEND FORM</span></div>
      </div>
      <span className="art-index">A MORE PERSONAL WAY TO SHOP</span>
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <section className="hero" id="top">
        <video
          aria-hidden="true"
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_084718_72a17915-4964-4059-afcd-22d59399b72e.mp4"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="Pearl Sithebe, home">
            <span className="wordmark__symbol" aria-hidden="true">P</span>
            <span>PEARL SITHEBE<span className="wordmark__dot">.</span></span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
          </nav>
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight />
          </a>
        </header>

        <div className="hero-content">
          <div className="hero-copy">
            <div className="availability"><span className="availability__dot" /> MARKETING × ADVERTISING × TECHNOLOGY</div>
            <h1>
              <span>Good ideas</span>
              <span>deserve <em>great</em></span>
              <span>digital.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Pearl — a full-stack developer building the digital experiences behind ambitious marketing.
            </p>
            <div className="hero-actions">
              <a className="button button--lime" href="#work">Explore selected work <ArrowRight /></a>
              <span className="hero-note">CREATIVE THINKING. SOLID ENGINEERING.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a campaign experience in development">
            <div className="visual-orbit visual-orbit--outer" />
            <div className="visual-orbit visual-orbit--inner" />
            <div className="visual-star">✳</div>
            <div className="visual-window">
              <div className="visual-window__bar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>STUDIO / CAMPAIGN PREVIEW</span>
                <span className="window-status"><b /> LIVE</span>
              </div>
              <div className="visual-window__canvas">
                <div className="canvas-copy">
                  <span className="canvas-kicker">BUILT FOR THE BIG REVEAL</span>
                  <span className="canvas-heading">Make<br /><i>somewhere</i><br />memorable.</span>
                  <span className="canvas-link">DISCOVER THE EXPERIENCE <b>↗</b></span>
                </div>
                <div className="canvas-sphere"><span /></div>
                <span className="canvas-index">01 — 04</span>
                <span className="canvas-cross">+</span>
              </div>
              <div className="visual-window__foot"><span>DESIGNED TO CONNECT</span><span>SCROLL TO EXPLORE ↓</span></div>
            </div>
            <div className="floating-code">
              <span className="code-indicator"><i /> DEPLOY READY</span>
              <span className="code-line"><b>const</b> experience =</span>
              <span className="code-line code-line--indent">build<span>(</span><em>“what’s next”</em><span>);</span></span>
              <span className="code-line code-line--result">→ shipped with care</span>
            </div>
            <span className="visual-orbit-label">IDEA / IN MOTION</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>FULL-STACK DEVELOPMENT / DIGITAL EXPERIENCES</span>
          <span>AUTOMOTIVE · WEALTH · BEAUTY · RETAIL</span>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-mark">✳</span> A RANGE OF STORIES, ONE SHARED STANDARD</span>
            <h2>Built for brands<br />that <em>move</em> people.</h2>
          </div>
          <p>
            From a single launch moment to a connected digital journey, I turn ambitious briefs into experiences people want to spend time with.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <article className={`project-card project-card--${project.art}`} key={project.number}>
              <div className="project-card__visual">
                <ProjectArtwork art={project.art} />
                <span className="project-card__number">{project.number} / 04</span>
              </div>
              <div className="project-card__details">
                <div className="project-card__copy">
                  <span className="project-sector">{project.sector}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-card__arrow" aria-hidden="true"><ArrowUpRight /></span>
                <span className="project-card__services">{project.services}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="work-disclaimer">
          An illustration of the kinds of digital experiences I build. Client names and campaign specifics are shared with permission.
        </p>
      </section>

      <section className="approach-section section-pad" id="approach">
        <div className="approach-topline">
          <span className="eyebrow eyebrow--light"><span className="eyebrow-mark">✳</span> THE SPACE BETWEEN IDEA AND IMPACT</span>
          <span className="approach-index">01 — 03 / HOW I WORK</span>
        </div>
        <div className="approach-content">
          <h2>Creative by<br />nature.<br /><em>Technical</em><br />by design.</h2>
          <div className="approach-copy">
            <span className="approach-mark">P<span>.</span></span>
            <p className="approach-lede">One partner from the first sketch to the final line of code.</p>
            <p>
              Marketing moves quickly. I work closely with creative, strategy and production teams to bring big ideas to life online — with the craft, flexibility and care to make every detail count.
            </p>
            <a className="text-link" href="#about">A little more about how I work <ArrowUpRight /></a>
          </div>
        </div>
        <div className="approach-bottomline">
          <span>IDEA → INTERACTION → IN THE WORLD</span>
          <span>DESIGNED WITH INTENT. BUILT TO WORK.</span>
        </div>
      </section>

      <section className="capabilities-section section-pad" id="about">
        <div className="capabilities-heading">
          <span className="eyebrow"><span className="eyebrow-mark">✳</span> WHAT I BRING TO THE TABLE</span>
          <h2>Full stack.<br /><em>Full picture.</em></h2>
          <p>
            I connect the front-end feeling to the back-end thinking — so the whole experience works as beautifully as it looks.
          </p>
        </div>
        <div className="capability-list">
          <article className="capability-row">
            <span className="capability-number">01</span>
            <h3>Front-end experiences</h3>
            <p>Responsive interfaces, considered motion and the small details that make a brand feel unmistakably itself.</p>
            <span className="capability-plus" aria-hidden="true">↗</span>
          </article>
          <article className="capability-row">
            <span className="capability-number">02</span>
            <h3>Full-stack builds</h3>
            <p>Connected, reliable web applications built around the needs of the idea, the team and the people using them.</p>
            <span className="capability-plus" aria-hidden="true">↗</span>
          </article>
          <article className="capability-row">
            <span className="capability-number">03</span>
            <h3>Campaign & commerce</h3>
            <p>Launch pages, campaign hubs and commerce journeys ready to meet audiences wherever they are.</p>
            <span className="capability-plus" aria-hidden="true">↗</span>
          </article>
          <article className="capability-row">
            <span className="capability-number">04</span>
            <h3>Creative collaboration</h3>
            <p>A calm, hands-on partner for agencies, studios and in-house teams — from early thinking through delivery.</p>
            <span className="capability-plus" aria-hidden="true">↗</span>
          </article>
        </div>
      </section>

      <footer className="contact-section section-pad" id="contact">
        <div className="contact-topline">
          <a className="wordmark wordmark--footer" href="#top" aria-label="Pearl Sithebe, back to top">
            <span className="wordmark__symbol" aria-hidden="true">P</span>
            <span>PEARL SITHEBE<span className="wordmark__dot">.</span></span>
          </a>
          <span>FULL-STACK DEVELOPER / CREATIVE TECHNOLOGY</span>
        </div>
        <div className="contact-main">
          <div>
            <span className="eyebrow eyebrow--light"><span className="eyebrow-mark">✳</span> THE NEXT GOOD THING STARTS HERE</span>
            <h2>Have a good<br /><em>brief?</em></h2>
          </div>
          <div className="contact-cta">
            <p>Tell me what you&apos;re working on. Let&apos;s make it matter.</p>
            <a className="button button--lime" href="mailto:hello@pearlsithebe.com">
              Start a conversation <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="contact-bottomline">
          <span>© {new Date().getFullYear()} PEARL SITHEBE</span>
          <span>BUILT WITH THOUGHT. MADE FOR PEOPLE.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
