import React from "react";
import "./FooterService.css";
import { redes } from "../../../data/socialLinks";
import { SocialLinks } from "../../molecules/socialLinks/SocialLink";
import { Button } from "../../atoms/button/Button";

export const FooterService = ({ variant = "default" }) => {
  return (
    <footer className={`footer-service footer-service--${variant}` }>
      {variant === "gallery-footer" && (
        <div className="footer-service__cta container">
          <div className="gallery-h3-p">
            <h3>Found a style you love?</h3>
            <p>Book an appointment with us and let's bring it to life.</p>
          </div>

          <Button variant="primary">BOOK NOW</Button>
        </div>
      )}

      <div className="footer-service__content container">
        <div className="footer-service__info">
          <h2>Polish & Glow Nail Salon</h2>

          <ul className="contact-service">
            <li>Phone: (111) 222333444</li>
            <li>Email: reservapp@gmail.com</li>
            <li>Address: Viña del Valle 1111</li>
            <li>Hours: 9AM-7PM</li>
          </ul>
        </div>

        <SocialLinks links={redes} variant="service" />
      </div>

      <div className="footer-copyright container">
        <p>
          © {new Date().getFullYear()} Polish & Glow Nail Salon. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};
