import React, { useState } from "react";
import "./NavigationLinks.css";

const NavigationLinks = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "HOME", href: "/" },
    { name: "SERVICES", href: "/services" },
    { name: "GALLERY", href: "/gallery" },
    { name: "PRICING", href: "#" },
    { name: "ABOUT US", href: "/about" },
    { name: "REVIEWS", href: "#" },
    { name: "CONTACT", href: "#" },
  ];

  return (
    <nav className={`navigation-links navigation-links--${props.variant}`}>
      <button
        className="navigation-links__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir o cerrar menú"
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      <ul className={isOpen ? "active" : ""}>
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.href} onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavigationLinks;
