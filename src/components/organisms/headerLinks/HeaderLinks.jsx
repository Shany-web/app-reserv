import React from "react";
import flor from "../../../assets/flor.png";
import Logo from "../../molecules/logo/Logo";
import NavigationLinks from "../../molecules/navigationLinks/NavigationLinks";
import "./HeaderLinks.css";
import { Button } from "../../atoms/button/Button";
import { Link } from "react-router-dom";

const HeaderLinks = () => {
  return (
    <div className="header-linkback">
      <div className="header-link ">
        <Logo
          image={flor}
          title="Polish & Glow"
          subtitle="Nail Salon"
          className="img-text"
        />
        <NavigationLinks variant="row" />
        <Button variant="primary">BOOK NOW</Button>
      </div>
    </div>
  );
};

export default HeaderLinks;
