import { Card } from "../../molecules/card/Card";

import manicureImg from "../../../assets/manicureImg.png";
import pedicureImg from "../../../assets/pedicureImg.png";
import nailArtImg from "../../../assets/nailArtImg.png";
import acrilicImg from "../../../assets/acrilicImg.png";
import lashImg from "../../../assets/lashImg.png";

import "./ServiceList.css";

const services = [
  {
    id: 1,
    image: manicureImg,
    title: "CLASSIC MANICURE",
    description: "A relaxing manicure for beautiful nails.",
    price: "$0.00",
  },
  {
    id: 2,
    image: pedicureImg,
    title: "LUXURY PEDICURE",
    description: "Relax and pamper your feet.",
    price: "$0.00",
  },
  {
    id: 3,
    image: acrilicImg,
    title: "GEL POLISH",
    description: "Long-lasting color and shine.",
    price: "$0.00",
  },
  {
    id: 4,
    image: nailArtImg,
    title: "NAIL ART",
    description: "Creative designs for your nails.",
    price: "$0.00",
  },
  {
    id: 5,
    image: acrilicImg,
    title: "ACRYLIC NAILS",
    description: "Beautiful and elegant nail extensions.",
    price: "$0.00",
  },
  {
    id: 6,
    image: lashImg,
    title: "LASH SERVICES",
    description: "Enhance your natural beauty.",
    price: "$0.00",
  },
];

const ServicesList = () => {
  return (
    <section className="services-list container">
      {services.map((service) => (
        <Card key={service.id} {...service} variant="service" />
      ))}
    </section>
  );
};

export default ServicesList;
