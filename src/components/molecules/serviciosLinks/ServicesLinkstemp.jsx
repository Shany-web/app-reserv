import React from "react";
import "./ServicesLinks.css";

const ServicesLinkstemp = ({ variant = "column" }) => {
  const links = [
    { name: "Manicure", href: "#" },
    { name: "Pedicure", href: "#" },
    { name: "Gel Polish", href: "#" },
    { name: "Nail Art", href: "#" },
    { name: "Acrilic Nail", href: "#" },
    { name: "Lashes Services", href: "#" },
  ];

  return (
    <nav className={`services-links services-links--${variant}`}>
      <ul>
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default ServicesLinkstemp;
