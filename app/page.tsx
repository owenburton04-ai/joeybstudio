import InquiryForm from "./components/InquiryForm";

const films = [
  { title: "Sarah + Tom", loc: "Lake Tahoe, CA", tile: "tile-1" },
  { title: "Maddie + Jake", loc: "Salt Lake City, UT", tile: "tile-2" },
  { title: "Emma + Chris", loc: "Sun Valley, ID", tile: "tile-3" },
  { title: "Lily + Sam", loc: "Zion National Park, UT", tile: "tile-4" },
  { title: "Grace + Ben", loc: "Moab, UT", tile: "tile-5" },
  { title: "Kate + Josh", loc: "Jackson Hole, WY", tile: "tile-6" },
];

const packages = [
  {
    name: "The Highlight",
    sub: "Essentials",
    items: [
      "4 to 6 minute highlight film",
      "6 hours of coverage",
      "Ceremony + toasts audio",
      "Delivered in 6 weeks",
    ],
  },
  {
    name: "The Full Day",
    sub: "Most popular",
    items: [
      "6 to 8 minute highlight film",
      "9 hours of coverage",
      "Full ceremony + toasts edit",
      "Drone coverage where allowed",
      "Delivered in 6 weeks",
    ],
  },
  {
    name: "The Story",
    sub: "Everything",
    items: [
      "8 to 10 minute feature film",
      "Full day coverage",
      "Full ceremony + toasts edit",
      "3 vertical reels for social",
      "Next-day teaser",
    ],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <div className="wrap">
          <a className="nav-mark" href="#top">
            Joey Ballard
          </a>
          <div className="nav-links">
            <a href="#films">Films</a>
            <a href="#packages">Packages</a>
            <a href="#inquire">Inquire</a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <p className="hero-tag">Wedding Films · Utah + Beyond</p>
          <h1>Wedding films for people who love the outdoors</h1>
          <p>
            I capture the mountains, the golden hour, and the two of you in the
            middle of it all. Films that feel like the day did.
          </p>
          <a className="btn" href="#inquire">
            Check my availability
          </a>
        </div>
        <span className="hero-note">Placeholder · Joey&apos;s footage here</span>
      </header>

      <section className="section about">
        <div className="wrap">
          <div className="about-portrait">
            <span className="placeholder-chip">Portrait placeholder</span>
          </div>
          <div>
            <span className="eyebrow">About Joey</span>
            <h2 className="section-title">Creating memories, one film at a time</h2>
            <p>
              I&apos;m Joey, a filmmaker based in Utah. I grew up with a camera
              in one hand and a trail map in the other, and I&apos;ve spent
              years filming the places and people I love most.
            </p>
            <p>
              Weddings are the best of both. <strong>Real moments, wild
              places, and a film you&apos;ll rewatch on every anniversary.</strong> I
              keep things simple and fun on the day, then get to work telling
              your story.
            </p>
            <p>Based in Utah. Happy to travel anywhere worth the drive (or the flight).</p>
          </div>
        </div>
      </section>

      <section className="section films" id="films">
        <div className="wrap">
          <div className="films-head">
            <div>
              <span className="eyebrow">Recent films</span>
              <h2 className="section-title">A few favorites</h2>
            </div>
            <p>
              Every couple and every place is different. Here&apos;s a taste of
              the days I&apos;ve been lucky enough to film.
            </p>
          </div>
          <div className="film-grid">
            {films.map((f) => (
              <div className={`film-tile ${f.tile}`} key={f.title}>
                <div>
                  <span className="film-title">{f.title}</span>
                  <span className="film-loc">{f.loc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="packages">
        <div className="wrap">
          <span className="eyebrow">Packages</span>
          <h2 className="section-title">What I offer</h2>
          <div className="package-grid">
            {packages.map((p) => (
              <div className="package" key={p.name}>
                <h3>{p.name}</h3>
                <span className="package-sub">{p.sub}</span>
                <ul>
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="package-cta" href="#inquire">
                  Inquire for pricing →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section inquire" id="inquire">
        <div className="wrap inquire-grid">
          <div className="inquire-intro">
            <span className="eyebrow">Inquire</span>
            <h2 className="section-title">Let&apos;s make something worth keeping</h2>
            <p>
              Tell me a little about your day and I&apos;ll get back to you
              within 48 hours with availability and pricing.
            </p>
            <p>
              Prefer email? Reach me at{" "}
              <a href="mailto:joeyballard40@gmail.com" style={{ textDecoration: "underline" }}>
                joeyballard40@gmail.com
              </a>
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <span className="footer-mark">Joey Ballard Films</span>
          <div className="footer-links">
            <a
              href="https://www.instagram.com/joey.ballard40/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://linktr.ee/joeyballard40"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
            <a
              href="https://linktr.ee/joeyballard40"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          </div>
          <span className="footer-note">
            Utah + anywhere worth traveling · joeyballard40@gmail.com
          </span>
        </div>
      </footer>
    </main>
  );
}
