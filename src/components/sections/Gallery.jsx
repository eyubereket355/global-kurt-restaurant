function Gallery() {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">TAKE A LOOK</span>
          <h2>Our Gallery</h2>
          <div className="gold-line centered"></div>
          <p>A glimpse of GLOBAL KURT &amp; LOUNGE.</p>
        </div>

        <div className="gallery-grid">
          <figure className="gallery-item gallery-large">
            <img
              src={`${import.meta.env.BASE_URL}images/hero/exterior-storefront.jpg`}
              alt="GLOBAL KURT & LOUNGE exterior"
              loading="lazy"
            />
            <figcaption>Our Exterior</figcaption>
          </figure>

          <figure className="gallery-item">
            <img
              src={`${import.meta.env.BASE_URL}images/gallery/interior-bar.jpg`}
              alt="GLOBAL KURT & LOUNGE interior"
              loading="lazy"
            />
            <figcaption>Our Interior</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Gallery;

