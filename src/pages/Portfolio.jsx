import { Link } from "react-router-dom";

import Residential from "../assets/Portfolio/Residential.jpg";
import Commercial from "../assets/Portfolio/Commercial.jpg";
import Interior from "../assets/Portfolio/Interior.jpg";
import Exterior from "../assets/Portfolio/Exterior.jpg";
import Renovation from "../assets/Portfolio/Renovation.jpg";


import { FaMapMarkerAlt } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";

const FeaturedProjects = [
  
];

const ProjectCategories = [
  {
    image: Residential,
    title: "Residential Projects",
    description:
      "Designing comfortable, elegant, and functional homes that reflect each client's lifestyle.",
  },

  {
    image: Commercial,
    title: "Commercial Projects",
    description:
      "Creating professional spaces that improve productivity, brand identity, and business success.",
  },

  {
    image: Interior,
    title: "Interior Design",
    description:
      "Transforming interiors with thoughtful planning, premium materials, and refined finishes.",
  },

  {
    image: Exterior,
    title: "Exterior Design",
    description:
      "Crafting beautiful facades, landscapes, and outdoor spaces with architectural excellence.",
  },

  {
    image: Renovation,
    title: "Renovation Projects",
    description:
      "Revitalizing existing spaces with modern upgrades and innovative design solutions.",
  },
];

const Portfolio = () => {
  return (
    <>
      {/* HERO SECTION */}

      <section className="bg-[#F4E7CA] px-6 py-28 text-center">
        <h1 className="font-[Barlow_Condensed] text-5xl sm:text-6xl lg:text-7xl font-bold text-[#191F21]">
          Our Portfolio
        </h1>

        <p className="max-w-4xl mx-auto mt-6 font-[Work_Sans] text-lg sm:text-xl leading-9 text-[#716F61]">
          Explore our architectural, interior, exterior, and construction
          projects showcasing creativity, craftsmanship, and timeless design.
        </p>

        <Link
          to="/Project"
          className="inline-block mt-10 bg-[#AB9F7F] text-[#191F21] font-[Work_Sans] px-8 py-4 rounded-lg transition-all duration-500 hover:bg-[#191F21] hover:text-white"
        >
          View Our Projects
        </Link>
      </section>

      {/* INTRO SECTION */}

      <section className="bg-white py-24 px-6">
        <h2 className="text-center font-[Barlow_Condensed] text-4xl sm:text-5xl font-bold text-[#191F21]">
          Every Project Tells a Unique Story
        </h2>

        <p className="max-w-5xl mx-auto mt-8 text-center font-[Work_Sans] text-lg leading-8 text-[#716F61]">
          From luxurious homes to modern commercial spaces, we create designs
          that combine innovation, functionality, and elegance.
        </p>
      </section>

      {/* CATEGORY SECTION */}

      <section className="bg-[#F4E7CA] py-24 px-6">
        <h2 className="text-center font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21] mb-16">
          Explore By Category
        </h2>

        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8">
          {ProjectCategories.map((category, index) => (
            <div
              key={index}
              className="w-full md:w-[45%] lg:w-[31%] bg-white rounded-3xl overflow-hidden shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {category.title}
                </h3>

                <p className="mt-4 font-[Work_Sans] leading-8 text-[#716F61]">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}

      <section className="bg-[#191F21] py-28 px-6 text-center">
        <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-white">
          Have a Project in Mind?
        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-lg leading-9 text-[#D1D5DB] font-[Work_Sans]">
          Let's build something extraordinary together. Whether it is your dream
          home, office, or commercial project.
        </p>

        <Link
          to="/Contact_Us"
          className="inline-block mt-10 bg-[#AB9F7F] text-[#191F21] px-8 py-4 rounded-lg font-[Work_Sans] font-semibold transition-all duration-500 hover:bg-white"
        >
          Book Free Consultation
        </Link>
      </section>
    </>
  );
};

export default Portfolio;
