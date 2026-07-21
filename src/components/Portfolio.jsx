import { Link } from "react-router-dom";

import Image1 from "../assets/DHA Multan Modern Villas.png";
import Image2 from "../assets/Commercial Plaza Facade Design.jpg";
import Image3 from "../assets/Minimalist Living Room Interior.jpg";
import Image4 from "../assets/Luxury Kitchen with Italian Finish.webp";

const projects = [
  {
    title: "Modern Villas in DHA Multan",
    category: "Residential Architecture",
    image: Image1,
  },
  {
    title: "Commercial Plaza Façade Design",
    category: "Commercial Design",
    image: Image2,
  },
  {
    title: "Minimalist Living Room Interior",
    category: "Interior Design",
    image: Image3,
  },
  {
    title: "Luxury Kitchen with Italian Finish",
    category: "Luxury Interior",
    image: Image4,
  },
];

const Portfolio = () => {
  return (
    <section className="bg-[#F4E7CA] px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <p className="mb-3 text-center font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          Our Projects
        </p>

        {/* Heading */}
        <h2 className="text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] md:text-6xl">
          Portfolio Highlights
        </h2>

        {/* Divider */}
        <div className="mx-auto my-6 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Description */}
        <p className="mx-auto max-w-3xl text-center font-[Work_Sans] text-lg leading-8 text-[#716F61]">
          Explore our selected projects showcasing innovative architecture,
          elegant interiors, striking exteriors, and exceptional craftsmanship.
        </p>

        {/* Button */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/Portfolio"
            className="rounded-md bg-[#AB9F7F] px-8 py-3 font-[Work_Sans] font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-[#8C8568] hover:text-white hover:shadow-xl"
          >
            View Full Portfolio
          </Link>
        </div>

        {/* Portfolio Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-[#AB9F7F]/20 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="mb-2 font-[Work_Sans] text-xs uppercase tracking-wider text-[#AB9F7F]">
                  {project.category}
                </p>

                <h3 className="font-[Barlow_Condensed] text-2xl font-semibold leading-tight text-[#191F21]">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
