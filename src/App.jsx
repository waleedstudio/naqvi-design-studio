import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsAndConditions from "./pages/TermsAndConditions.jsx";
import Projects from "./pages/Projects.jsx";
import MrSalmanResidence from "./pages/projects/MrSalmanResidence.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="Contact_Us" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="project" element={<Projects />} />
        <Route
          path="projects/mr-salman-residence"
          element={<MrSalmanResidence />}
        />
        <Route path="Privacy_Policy" element={<PrivacyPolicy />} />
        <Route path="Terms-&-Conditions" element={<TermsAndConditions />} />
      </Route>
    </Routes>
  );
};

export default App;
