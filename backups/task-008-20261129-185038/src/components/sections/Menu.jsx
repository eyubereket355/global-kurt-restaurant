function Menu() {
  return (
    <section className="section menu-section" id="menu">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">DISCOVER</span>
          <h2>Our Menu</h2>
          <div className="gold-line centered"></div>
          <p>
            Menu items, descriptions, and prices will be added
            after confirmation with the restaurant.
          </p>
        </div>

        <div className="menu-preview-grid">
          <article className="menu-preview-card">
            <span className="preview-number">01</span>
            <h3>Food Menu</h3>
            <p>Restaurant menu details coming soon.</p>
          </article>

          <article className="menu-preview-card">
            <span className="preview-number">02</span>
            <h3>Drinks Menu</h3>
            <p>Available selections will be added soon.</p>
          </article>

          <article className="menu-preview-card">
            <span className="preview-number">03</span>
            <h3>Special Selections</h3>
            <p>More details will be shared after confirmation.</p>
          </article>
        </div>

        <a className="outline-button" href="#reservations">
          Reserve a Table
        </a>
      </div>
    </section>
  );
}

export default Menu;
