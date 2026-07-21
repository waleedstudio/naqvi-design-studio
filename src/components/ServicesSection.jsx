import { Link } from "react-router-dom";

import Image1 from "../assets/Architecture & Planning.jpg";
import Image2 from "../assets/Construction & Renovation.jpg";
import Image3 from "../assets/Interior Designing.jpg";
import Image4 from "../assets/Exterior Designing.jpg";
import Image5 from "../assets/Custom Designing Services.jpg";

const services = [
  {
    title: "Architecture & Planning",
    image: Image1,
    alt: "Architecture and Planning",
    features: [
      "Smart space planning",
      "Concept development",
      "2D & 3D architectural drawings",
    ],
  },
  {
    title: "Construction & Renovation",
    image: Image2,
    alt: "Construction and Renovation",
    features: [
      "Residential & commercial projects",
      "Turnkey construction solutions",
      "On-site project management",
    ],
  },
  {
    title: "Interior Designing",
    image: Image3,
    alt: "Interior Designing",
    features: [
      "Modern & traditional aesthetics",
      "Furniture layouts & material selection",
      "Lighting & color consultancy",
    ],
  },
  {
    title: "Exterior Designing",
    image: Image4,
    alt: "Exterior Designing",
    features: [
      "Façade design",
      "Landscape architecture",
      "Outdoor living spaces",
    ],
  },
  {
    title: "Custom Designing Services",
    image: Image5,
    alt: "Custom Designing Services",
    features: [
      "Personalized design consultations",
      "3D modeling & visualization",
      "Theme-based design packages",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-[#F4E7CA] py-24 px-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <p className="mb-3 text-center font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          Our Expertise
        </p>

        {/* Heading */}
        <h2 className="text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] md:text-6xl">
          Our Services
        </h2>

        {/* Divider */}
        <div className="mx-auto my-6 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Description */}
        <p className="mx-auto mb-16 max-w-3xl text-center font-[Work_Sans] text-base leading-8 text-[#716F61] md:text-lg">
          At Naqvi Design Studio, we offer a complete range of architectural,
          interior, exterior, and construction services designed to transform
          your ideas into timeless spaces with creativity, precision, and
          exceptional craftsmanship.
        </p>

        {/* Services */}
        <div className="flex flex-wrap justify-center gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#AB9F7F]/20 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-4 font-[Barlow_Condensed] text-3xl font-semibold text-[#191F21]">
                  {service.title}
                </h3>

                <ul className="flex-1 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-[Work_Sans] text-[#716F61]"
                    >
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#AB9F7F]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/Services"
            className="rounded-md bg-[#AB9F7F] px-8 py-3 font-[Work_Sans] font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-[#8C8568] hover:text-white hover:shadow-xl"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
