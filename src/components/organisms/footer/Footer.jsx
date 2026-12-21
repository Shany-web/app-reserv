import React from "react";
import { HeaderItem } from "../../molecules/headerItem/HeaderItem";
import Logo from "../../molecules/logo/Logo";
import flor2 from "../../../assets/flor2.png";
import NavigationLinks from "../../molecules/navigationLinks/NavigationLinks";
import "./Footer.css";
import Input from "../../atoms/input/input";
import { Button } from "../../atoms/button/Button";
import ServicesLinkstemp from "../../molecules/serviciosLinks/ServicesLinkstemp";

const Footer = () => {
  return (
    <div className="footer">
      <div>
        <Logo
          image={flor2}
          title="Polish & Glow"
          subtitle="Nail Salon"
          className="img-text"
        />
        <div>
          <p>
            Profesional nail care in a clean,
            <br />
            resisting and luxurious environment.
            <br />
            Because you deserve to shine
          </p>
        </div>
      </div>

      <div>
        <h5>QUICK LINKS</h5>
        <NavigationLinks variant="column" />
      </div>
      <div>
        <h4>SERVICES</h4>
        <ServicesLinkstemp />
      </div>

      <div>
        <h4>CONTACT US</h4>
        <ul className="item-secondary">
          <li>
            <HeaderItem iconName="phone" text="(111) 222333444" />
          </li>

          <li>
            <HeaderItem iconName="location" text="Viña del Valle 1111" />
          </li>

          <li>
            <HeaderItem iconName="mail" text="reservapp@gmail.com" />
          </li>

          <li>
            <HeaderItem iconName="horario" text="Mon-Sun: 9AM-7PM" />
          </li>
        </ul>
      </div>
      <div>
        <h4>NEWSLETTER</h4>
        <p>
          Stay updated on special
          <br />
          offers and beauty tips!
        </p>
        <Input
          type="email"
          placeholder="Your email address"
          variant="newsletter"
          className="input"
        />
        <div>
          <Button variant="primary" className="btn-subscribe">SUBSCRIBE</Button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
