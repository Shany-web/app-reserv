import React from "react";
import "./Logo.css"

const Logo = ({ image, title, subtitle, className = "" }) => {
  return (
    <div className={`logo ${className}`}>
      <img src={image} alt={title} />

      <div className="logo__text">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
};

export default Logo;

export const Title = ({
  children,
  size = "md",
  weight = "normal",
  color,
  as: Tag = "p",
  className = "",
}) => {
  return (
    <Tag
      className={`paragraph paragraph--${size} paragraph--${weight} ${className}`.trim()}
      style={color ? { color } : undefined}
    >
      {children}
    </Tag>
  );
};
