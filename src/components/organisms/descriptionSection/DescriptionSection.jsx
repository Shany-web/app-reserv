import React from "react";
import { Button } from "../../atoms/button/Button";
import { FaArrowRight } from "react-icons/fa";
import { HeaderItem } from "../../molecules/headerItem/HeaderItem";
import back from "../../../assets/back.png";
import "./DescriptionSection.css";

const DescriptionSection = ({ variant = "default" }) => {
  const renderContent = () => {
    switch (variant) {
      case "simple":
        return (
          <>
            <h1>Our Services</h1>
            <p>Beauty begins at your fingertips</p>
          </>
        );

      case "gallery":
        return (
          <>
            <h1>Your Next Nail Inspiration</h1>
            <p>Explore our gallery and find your perfect style</p>
          </>
        );

      case "about":
        return (
          <>
            <h1>About Us</h1>
            <p>Discover the beauty behind Polish & Glow</p>
          </>
        );

      case "contact":
        return (
          <>
            <h1>Contact Us</h1>
            <p>We would love to hear from you</p>
          </>
        );
      default:
        return (
          <>
            <p className="p1">BEAUTY AT YOUR FINGERS</p>

            <div className="desc-h1">
              <h1>Flawless Nails.</h1>
              <h1>Every Time.</h1>
            </div>

            <div className="desc-p">
              <p>Professional nail care in a relaxing luxury environment.</p>
              <p>Because you deserve to look and feel amazing.</p>
            </div>

            <div className="btn">
              <Button variant="primary">
                BOOK AN APPOINTMENT <FaArrowRight />
              </Button>

              <Button variant="secondary">OUR SERVICES</Button>
            </div>

            <div className="icono">
              <HeaderItem iconName="sanitized" text="Sanitized Tools." />
              <HeaderItem iconName="premium" text="Premium Products." />
              <HeaderItem iconName="heart" text="Skilled Technicians." />
            </div>
          </>
        );
    }
  };

  return (
    <div
      className={`description description--${variant}`}
      style={{ backgroundImage: `url(${back})` }}
    >
      <div className="desc-section container">{renderContent()}</div>
    </div>
  );
};

export default DescriptionSection;
