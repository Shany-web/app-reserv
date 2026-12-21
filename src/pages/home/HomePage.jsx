import About from "../../components/organisms/about/About";
import DescriptionSection from "../../components/organisms/descriptionSection/descriptionSection";
import Header from "../../components/organisms/header/Header";
import HeaderLinks from "../../components/organisms/headerLinks/HeaderLinks";
import { ServicesSection } from "../../components/organisms/servicesSection/ServicesSection";
import Oferta from "../../components/molecules/oferta/Oferta";
import Gallery from "../../components/organisms/gallery/Gallery";
import { Button } from "../../components/atoms/button/Button";
import { FaArrowRight } from "react-icons/fa6";
import TestimonySection from "../../components/organisms/testimonySection/TestimonySection";
import Prefooter from "../../components/molecules/prefooter/Prefooter";
import Footer from "../../components/organisms/footer/Footer";
import SectionTitle from "../../components/molecules/sectionTitle/SectionTitle";

const Homepage = () => {
  return (
    <>
      <div className="navbar-sticky">
        <Header />
        <HeaderLinks />
      </div>
      <DescriptionSection />
      <SectionTitle subtitle="OUR SERVICES" title="Nail Care, Perfected" />

      <ServicesSection />
      <About />
      <Oferta />
      <SectionTitle
        title="NAIL ART GALLERY"
        subtitle="Inspiration for Your next"
      />
      <Gallery />
      <div className="gallery-btn">
        <Button variant="secondary">
          VIEW ALL GALLERY
          <FaArrowRight />{" "}
        </Button>
      </div>
      <div className="client-testimony">
        <p>WHAT OUR CLIENTS SAY</p>
        <h3>Loved BY Clients Across The USA</h3>
      </div>
      <TestimonySection />
      <Prefooter />
      <Footer />
    </>
  );
};
export default Homepage;
