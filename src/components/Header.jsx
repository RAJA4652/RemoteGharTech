import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    document.body.classList.remove("menu-open");
  }, [location.pathname]);

  function toggleMenu() {
    const nextState = !menuOpen;
    setMenuOpen(nextState);
    document.body.classList.toggle("menu-open", nextState);
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="RemotegharTech home">
        <img src={logo} alt="RemoteGharTech AI logo" />
        <span>
          remoteghar<span className="brand-accent">tech</span>
          <small>Ideas into impact</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
      </button>

      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/pricing">Pricing</NavLink>
        <NavLink to="/hire-developer">Hire Developer</NavLink>
        <NavLink className="nav-contact" to="/contact">
          Contacts <span aria-hidden="true">↗</span>
        </NavLink>
      </nav>
    </header>
  );
}
