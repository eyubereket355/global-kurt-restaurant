function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Global Kurt and Lounge home">
        <span className="brand-main">GLOBAL KURT</span>
        <span className="brand-sub">& LOUNGE</span>
      </a>

      <nav className="navigation" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#menu">Menu</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
