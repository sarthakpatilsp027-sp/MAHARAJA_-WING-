
import { Link, useLocation } from "react-router-dom";

const links = [
  ["HOME", "/"],
  ["ABOUT US", "/about"],
  ["COURSES", "/courses"],
  ["LEARNING", "/learning"],
  ["CONTACT", "/#contact"],
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="mw-header">
      <nav className="mw-navbar">

        <Link to="/" className="mw-logo">
          <span className="mw-logo-mark">MW</span>

          <span className="mw-logo-name">
            MAHARAJA <strong>WINGS</strong>
            <small>AVIATION ACADEMY</small>
          </span>
        </Link>

        <div className="mw-nav-links">
          {links.map(([label, href]) => (
            <Link
              key={label}
              to={href}
              className={
                location.pathname === href ? "active" : ""
              }
            >
              {label}
            </Link>
          ))}
        </div>

        <Link to="/courses" className="mw-nav-button">
          EXPLORE NOW <span>↗</span>
        </Link>

      </nav>
    </header>
  );
}
