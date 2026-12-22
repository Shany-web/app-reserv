import { Title } from "../../atoms/Title";
import { Icon } from "../../atoms/icons/Icon";
import { Button } from "../../atoms/button/Button";
import "./Card.css";

export const Card = ({
  image,
  iconName = "",
  title = "",
  description = "",
  price = "",
  link = "#",
  variant = "default",
}) => {
  return (
    <article className={`service-card service-card--${variant}`}>
      <img className="service-card__image" src={image} alt={title} />

      {iconName && (
        <div className="service-card__icon">
          <Icon name={iconName} size={22} decorative />
        </div>
      )}

      <div className="service-card__body">
        <h3 className="service-card__title">{title}</h3>

        <Title size="sm">{description}</Title>

        {variant === "service" && (
          <p className="service-card__price">{price}</p>
        )}

        {variant === "default" && (
          <a className="service-card__link" href={link}>
            LEARN MORE
          </a>
        )}

        {variant === "service" && <Button variant="primary">BOOK NOW</Button>}
      </div>
    </article>
  );
};
