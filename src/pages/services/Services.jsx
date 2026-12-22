import HeaderLinks from "../../components/organisms/headerLinks/HeaderLinks";
import DescriptionSection from "../../components/organisms/descriptionSection/descriptionSection";
import ServiceList from "../../components/organisms/serviceList/ServiceList";
import FAQSection from "../../components/organisms/faqSection/FAQSection";
import { FooterService } from "../../components/organisms/footer/FooterService";

const Services = () => {
  return (
    <>
      <HeaderLinks />
      <DescriptionSection variant="simple" />
      <ServiceList />
      <FAQSection />
      <FooterService />
    </>
  );
};

export default Services;
