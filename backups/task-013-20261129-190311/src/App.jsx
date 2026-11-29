import React, { useEffect, useState } from "react";
import "./styles/luxury.css";

const exterior = "/images/hero/exterior-storefront.jpg";
const interior = "/images/gallery/interior-bar.jpg";

const galleryImages = [
  { src: exterior, title: "The Entrance", category: "THE EXPERIENCE" },
  { src: interior, title: "Inside the Lounge", category: "THE ATMOSPHERE" },
  { src: interior, title: "An Evening to Remember", category: "THE LOUNGE" },
  { src: exterior, title: "Welcome to Global Kurt", category: "THE DESTINATION" }
];

const menuCategories = [
  {
    number: "01",
    title: "Food & Dining",
    description: "Discover a dining experience made for memorable moments.",
    note: "MENU DETAILS COMING SOON"
  },
  {
    number: "02",
    title: "Drinks & Refreshments",
    description: "Explore the drinks and refreshments available at the lounge.",
    note: "MENU DETAILS COMING SOON"
  },
  {
    number: "03",
    title: "The Lounge",
    description: "A place to relax, connect and enjoy the atmosphere.",
    note: "EXPERIENCE DETAILS COMING SOON"
  }
];

function Arrow({ diagonal = false }) {
  return <span className="arrow-icon">{diagonal ? "↗" : "→"}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#home" className="brand" onClick={close}>
        <span className="brand-mark">GK</span>
        <span className="brand-name">
          GLOBAL KURT
          <small>& LOUNGE</small>
        </span>
      </a>

      <nav className={`main-nav ${open ? "nav-open" : ""}`}>
        {[
          ["Home", "#home"],
          ["Our Story", "#about"],
          ["Experience", "#experience"],
          ["Gallery", "#gallery"],
          ["Reservations", "#reservations"]
        ].map(([label, href]) => (
          <a href={href} key={label} onClick={close}>{label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={close}>
          Contact <Arrow diagonal />
        </a>
      </nav>

      <button
        className={`menu-toggle ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = document.querySelector(`[data-reveal-id="${id}"]`);
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const id = React.useId();

  return (
    <div
      data-reveal-id={id}
      className={`reveal ${visible ? "revealed" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-overlay" />

      <div className="hero-topline">
        <span>AN EXPERIENCE BEYOND THE ORDINARY</span>
        <span>EST. IN ADDIS ABABA</span>
      </div>

      <div className="hero-content">
        <Reveal>
          <p className="eyebrow light">WELCOME TO GLOBAL KURT</p>
        </Reveal>

        <Reveal delay={120}>
          <h1>
            A PLACE TO
            <br />
            <em>FEEL THE MOMENT.</em>
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="hero-description">
            Discover the atmosphere of Global Kurt & Lounge.
            A destination for dining, connection and memorable moments.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="hero-actions">
            <a href="#experience" className="button button-light">
              Discover the experience <Arrow diagonal />
            </a>
            <a href="#about" className="text-link light-link">
              Explore our story <Arrow />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="hero-bottom">
        <span>ADDIS ABABA · ETHIOPIA</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
        <span>GLOBAL KURT & LOUNGE</span>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-label="Dining, lounge and experience">
      <div className="marquee-track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>
            DINING <i>✳</i> LOUNGE <i>✳</i> CONNECTION <i>✳</i> EXPERIENCE <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-kicker">
        <span>01 / OUR STORY</span>
        <span>THE GLOBAL KURT EXPERIENCE</span>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">MORE THAN A DESTINATION</p>
            <h2>
              Made for
              <br />
              <em>the moments</em>
              <br />
              that matter.
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="body-copy">
              Global Kurt & Lounge brings together dining, atmosphere
              and connection in one destination. Whether you are meeting
              friends or taking time to unwind, discover a space designed
              around the experience.
            </p>
            <a href="#gallery" className="underlined-link">
              Explore the atmosphere <Arrow diagonal />
            </a>
          </Reveal>
        </div>

        <Reveal className="about-visual" delay={180}>
          <div className="image-frame">
            <img src={interior} alt="Interior atmosphere of Global Kurt & Lounge" />
          </div>
          <span className="image-caption">A CLOSER LOOK INSIDE</span>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section experience-inner">
        <div className="section-kicker light-kicker">
          <span>02 / THE EXPERIENCE</span>
          <span>DISCOVER GLOBAL KURT</span>
        </div>

        <Reveal>
          <div className="experience-heading">
            <p className="eyebrow light">THOUGHTFULLY YOURS</p>
            <h2>
              Every visit.
              <br />
              <em>A different story.</em>
            </h2>
          </div>
        </Reveal>

        <div className="experience-cards">
          {menuCategories.map((item, index) => (
            <Reveal key={item.number} delay={index * 110}>
              <article className="experience-card">
                <div className="card-number">{item.number}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-note">{item.note}</span>
                </div>
                <span className="card-arrow"><Arrow diagonal /></span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const handleKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((v) => (v + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") setActive((v) => (v - 1 + galleryImages.length) % galleryImages.length);
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-kicker">
        <span>03 / THE GALLERY</span>
        <span>A VISUAL IMPRESSION</span>
      </div>

      <Reveal>
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">STEP INSIDE</p>
            <h2>See the <em>feeling.</em></h2>
          </div>
          <p className="body-copy">
            A glimpse of the place, the atmosphere and the experience.
          </p>
        </div>
      </Reveal>

      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <Reveal key={`${item.title}-${index}`} delay={index * 70}>
            <button
              className={`gallery-item gallery-item-${index + 1}`}
              onClick={() => setActive(index)}
              aria-label={`Open image: ${item.title}`}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <span className="gallery-overlay">
                <small>{item.category}</small>
                <strong>{item.title}</strong>
                <span className="gallery-plus">+</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image">
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">×</button>
          <button className="lightbox-prev" onClick={() => setActive((active - 1 + galleryImages.length) % galleryImages.length)} aria-label="Previous image">←</button>
          <img src={galleryImages[active].src} alt={galleryImages[active].title} />
          <button className="lightbox-next" onClick={() => setActive((active + 1) % galleryImages.length)} aria-label="Next image">→</button>
          <p>{galleryImages[active].title}</p>
        </div>
      )}
    </section>
  );
}

function Reservation() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    guests: "2",
    time: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSubmitted(false);
  };

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="reservation-section" id="reservations">
      <div className="reservation-image" />
      <div className="reservation-shade" />

      <div className="reservation-content section">
        <div className="section-kicker light-kicker">
          <span>04 / RESERVATIONS</span>
          <span>PLAN YOUR VISIT</span>
        </div>

        <div className="reservation-grid">
          <Reveal>
            <p className="eyebrow light">YOUR TABLE AWAITS</p>
            <h2>
              Make a moment
              <br />
              <em>of it.</em>
            </h2>
            <p className="reservation-description">
              Planning a visit? Share your preferred details.
              The form is currently a demonstration and does not send
              a booking to the restaurant.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <form className="reservation-form" onSubmit={submit}>
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Preferred date
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={update}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </label>
                <label>
                  Guests
                  <select name="guests" value={form.guests} onChange={update}>
                    {["1", "2", "3", "4", "5", "6", "7", "8"].map((n) => (
                      <option key={n} value={n}>{n} {n === "1" ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Preferred time
                <select name="time" value={form.time} onChange={update} required>
                  <option value="">Choose a preferred time</option>
                  <option>12:00</option>
                  <option>14:00</option>
                  <option>16:00</option>
                  <option>18:00</option>
                  <option>20:00</option>
                </select>
              </label>

              <button className="button button-light form-submit" type="submit">
                Preview reservation <Arrow diagonal />
              </button>

              {submitted && (
                <p className="form-notice" role="status">
                  Preview created for {form.name}, {form.guests} guest(s),
                  on {form.date} at {form.time}. This is not a confirmed booking.
                </p>
              )}
              <small className="form-disclaimer">
                DEMONSTRATION ONLY · NO BOOKING IS SENT OR CONFIRMED
              </small>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-kicker">
        <span>05 / GET IN TOUCH</span>
        <span>WE LOOK FORWARD TO WELCOMING YOU</span>
      </div>

      <Reveal>
        <div className="contact-main">
          <p className="eyebrow">THE NEXT MOMENT STARTS HERE</p>
          <h2>
            Let's make
            <br />
            <em>it memorable.</em>
          </h2>
          <a href="#reservations" className="button button-dark">
            Plan your visit <Arrow diagonal />
          </a>
        </div>
      </Reveal>

      <div className="contact-details">
        <div>
          <span className="detail-label">LOCATION</span>
          <p>Address to be confirmed</p>
        </div>
        <div>
          <span className="detail-label">CONTACT</span>
          <p>Contact details to be confirmed</p>
        </div>
        <div>
          <span className="detail-label">OPENING HOURS</span>
          <p>Hours to be confirmed</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#home" className="footer-brand">GLOBAL KURT<span>®</span></a>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </div>
      <div className="footer-bottom">
        <span>GLOBAL KURT & LOUNGE</span>
        <span>ADDIS ABABA · ETHIOPIA</span>
        <span>WEBSITE CONCEPT BY NEXORA TECHNOLOGIES</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}


function PremiumUI() {
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame;
    let start;
    let finishTimer;

    const animate = (now) => {
      if (start === undefined) start = now;

      const percentage = Math.min(
        100,
        Math.round(((now - start) / 1100) * 100)
      );

      setLoaderProgress(percentage);

      if (percentage < 100) {
        frame = requestAnimationFrame(animate);
      } else {
        finishTimer = window.setTimeout(() => setLoading(false), 300);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      if (finishTimer) window.clearTimeout(finishTimer);
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        total > 0
          ? Math.min(100, Math.round((window.scrollY / total) * 100))
          : 0
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "experience",
      "gallery",
      "reservations",
      "contact"
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("premium-loading", loading);

    return () => {
      document.body.classList.remove("premium-loading");
    };
  }, [loading]);

  return (
    <>
      {loading && (
        <div
          className="luxury-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Global Kurt and Lounge website"
        >
          <div className="loader-brand">GLOBAL KURT</div>
          <div className="loader-line">
            <span style={{ width: `${loaderProgress}%` }} />
          </div>
          <div className="loader-number">{loaderProgress}%</div>
          <small>AN EXPERIENCE BEYOND THE ORDINARY</small>
        </div>
      )}

      <div
        className="reading-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="active-section-indicator" aria-hidden="true">
        {activeSection.toUpperCase()}
      </div>
    </>
  );
}
export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".parallax-image");
    const onScroll = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = (rect.top - window.innerHeight / 2) * -0.035;
        element.style.setProperty("--parallax-y", `${distance}px`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <PremiumUI /><div className="page-grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Gallery />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}


