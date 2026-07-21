import Contact from "../components/Contact.jsx";
import Hero from "../components/Hero.jsx";
import Portfolio from "../components/Portfolio.jsx";
import ServicesSection from "../components/ServicesSection.jsx";
import Testimonials from "../components/Testimonials.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
const Home = () => {
  return (
    <>
      <Hero />
      <ServicesSection/>
      <WhyChooseUs />
      <Portfolio />
      <Contact />
      <Testimonials />
    </>
  );
};

export default Home;
