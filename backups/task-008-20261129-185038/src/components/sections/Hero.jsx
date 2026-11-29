function Hero() {
  return (
    <main id="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-eyebrow">WELCOME TO</p>

            <h1 id="hero-title">GLOBAL KURT & LOUNGE</h1>

            <p className="hero-description">
              A place to gather, unwind, and enjoy the moment.
            </p>

            <a className="hero-button" href="#menu">
              Explore Menu
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Hero;
