function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#home">
          GLOBAL KURT <span>&amp; LOUNGE</span>
        </a>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#reservations">Reservations</a>
          <a href="#contact">Contact</a>
        </nav>

        <p>
          © {new Date().getFullYear()} GLOBAL KURT &amp; LOUNGE.
          All rights reserved.
        </p>
        <small>Website concept by NEXORA Technologies</small>
      </div>
    </footer>
  );
}

export default Footer;
