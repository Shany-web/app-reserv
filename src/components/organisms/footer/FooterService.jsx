import React from "react";
import "./FooterService.css";
import { redes } from "../../../data/socialLinks";
import { SocialLinks } from "../../molecules/socialLinks/SocialLink";

export const FooterService = () => {
  return (
    <div>
      {" "}
      <div className="footer-service">
        <div>
          <h2>Polish & Glow Nail Salon</h2>
          <ul className="contact-service">
            <li>Phone: (111) 222333444</li>
            <li>Email: reservapp@gmail.com</li>
            <li>Address: Viña del Valle 1111 </li>
            <li>Hours: 9AM-7PM</li>
          </ul>
        </div>
        <SocialLinks links={redes} variant="service" />
        <div className="footer-copyright">
          <p>
            © {new Date().getFullYear()} Polish & Glow. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
