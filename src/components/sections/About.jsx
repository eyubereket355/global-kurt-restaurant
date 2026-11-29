function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container about-grid">
        <div className="about-copy">
          <span className="eyebrow">GET TO KNOW US</span>
          <h2>A Place to Gather</h2>
          <div className="gold-line"></div>
          <p>
            Welcome to GLOBAL KURT &amp; LOUNGE.
            A space to gather, unwind, and enjoy the moment.
          </p>
        </div>

        <div className="about-photo">
          <img
            src={`${import.meta.env.BASE_URL}images/gallery/interior-bar.jpg`}
            alt="Interior of GLOBAL KURT & LOUNGE"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default About;

