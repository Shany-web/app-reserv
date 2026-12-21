import { Title } from "../../atoms/Title";
import "./SectionTitle.css";

const SectionTitle = ({ title, subtitle,}) => {
  return (
    <div className="desc-service">
      <Title as="p" size="sm" weight="normal">
        {title}
      </Title>

      <Title as="h3" size="lg" weight="bold">
        {subtitle}
      </Title>
    </div>
  );
};

export default SectionTitle;
