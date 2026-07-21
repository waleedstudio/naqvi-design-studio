import { Link } from "react-router-dom";

import {
  FaCheck,
  FaBuilding,
  FaCouch,
  FaPalette,
  FaHammer,
  FaLightbulb,
  FaComments,
  FaPenRuler,
  FaHelmetSafety,
  FaCircleCheck,
  FaArrowRight,
} from "react-icons/fa6";

const serviceCards = [
  {
    title: "Architecture & Planning",
    icon: FaBuilding,
    description:
      "We create architectural solutions that balance creativity, functionality, sustainability, and modern aesthetics. Every design is carefully planned to maximize comfort, beauty, and value.",
    features: [
      "Residential Architecture",
      "Commercial Architecture",
      "2D Floor Plans",
      "3D Architectural Visualization",
      "Concept Development",
      "Building Elevation",
    ],
  },

  {
    title: "Interior Design",
    icon: FaCouch,
    description:
      "Our interior designers craft beautiful and functional spaces that reflect your personality while ensuring maximum comfort, exceptional quality, and timeless elegance.",
    features: [
      "Living Room Design",
      "Bedroom Design",
      "Kitchen Design",
      "Office Interiors",
      "Material Selection",
      "Color Consultation",
    ],
  },

  {
    title: "Exterior Design",
    icon: FaPalette,
    description:
      "We create visually striking exteriors that combine architectural excellence with practical functionality, ensuring every project leaves a lasting impression.",
    features: [
      "Front Elevation",
      "Landscape Design",
      "Outdoor Living Areas",
      "Boundary Wall Design",
      "Garden Planning",
      "Terrace Design",
    ],
  },

  {
    title: "Construction & Renovation",
    icon: FaHammer,
    description:
      "From foundation to finishing, our construction team delivers high-quality workmanship with strict quality control, efficient execution, and transparent project management.",
    features: [
      "Residential Construction",
      "Commercial Construction",
      "Grey Structure",
      "Turnkey Projects",
      "Renovation",
      "Site Supervision",
    ],
  },

  {
    title: "Custom Design Solutions",
    icon: FaLightbulb,
    description:
      "Every client is unique. Our personalized design solutions are tailored to your vision, lifestyle, and project requirements.",
    features: [
      "Smart Home Planning",
      "3D Visualization",
      "Custom Furniture",
      "Landscape Concepts",
      "Luxury Design Packages",
      "Space Optimization",
    ],
  },
];

const processSteps = [
  {
    title: "Consultation",
    icon: FaComments,
    description:
      "We understand your goals, budget, and design vision before beginning the project.",
  },

  {
    title: "Planning",
    icon: FaPenRuler,
    description:
      "Our architects prepare layouts and technical plans tailored to your needs.",
  },

  {
    title: "Construction",
    icon: FaHelmetSafety,
    description:
      "Our team executes the project with precision, quality, and transparency.",
  },

  {
    title: "Final Handover",
    icon: FaCircleCheck,
    description:
      "We complete inspections, ensure quality, and deliver your dream space on time.",
  },
];

const trustPoints = [
  "Experienced Professionals",
  "Innovative Designs",
  "Client-Centric Approach",
  "Transparent Pricing",
  "On-Time Delivery",
  "Premium Quality",
];

const Services = () => {
  return (
    <>
      {/* Hero */}

      <section className="bg-[#F4E7CA] px-6 py-24 text-center">
        <p className="font-[Work_Sans] text-sm uppercase tracking-[0.3em] text-[#AB9F7F] mb-5">
          Our Expertise
        </p>

        <h1 className="font-[Barlow_Condensed] text-4xl sm:text-5xl lg:text-7xl font-bold text-[#191F21]">
          Architecture, Interior Design & Construction Services
        </h1>

        <p className="max-w-4xl mx-auto mt-6 text-lg sm:text-xl leading-9 text-[#716F61] font-[Work_Sans]">
          From concept to completion, Naqvi Design Studio provides innovative
          architectural solutions, elegant interior and exterior designs, and
          reliable construction services tailored to your vision.
        </p>

        <Link
          to="/Contact_Us"
          className="
          inline-block mt-10
          bg-[#AB9F7F]
          text-[#191F21]
          px-8 py-4
          rounded-lg
          font-[Work_Sans]
          transition-all duration-500
          hover:bg-[#191F21]
          hover:text-white
          "
        >
          Book Consultation
        </Link>
      </section>

      {/* Introduction */}

      <section className="bg-white px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] mb-6">
            Designing Spaces That Reflect Your Vision
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8">
            At Naqvi Design Studio, we believe every project deserves
            creativity, precision, and attention to detail. Whether you are
            planning your dream home, commercial building, or renovation
            project, we transform ideas into inspiring spaces built to last.
          </p>
        </div>
      </section>

      {/* Services */}

      <section className="bg-[#F4E7CA] px-6 py-24">
        <h2 className="text-center font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21] mb-16">
          Our Professional Services
        </h2>

        <div
          className="
          max-w-7xl mx-auto
          flex flex-wrap
          justify-center
          gap-8
          "
        >
          {serviceCards.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="
                w-full
                md:w-[45%]
                lg:w-[30%]
                bg-white
                rounded-3xl
                p-8
                shadow-md
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all duration-500
                "
              >
                <Icon className="text-4xl text-[#AB9F7F] mb-6" />

                <h3 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {service.title}
                </h3>

                <p className="mt-4 text-[#716F61] leading-8 font-[Work_Sans]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="
                    flex items-center gap-3
                    text-[#716F61]
                    font-[Work_Sans]
                    "
                    >
                      <FaCheck className="text-[#AB9F7F]" />

                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}

      <section className="bg-white px-6 py-24">
        <h2 className="text-center font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21] mb-16">
          Our Design Process
        </h2>

        <div
          className="
        max-w-6xl mx-auto
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
        gap-10
        "
        >
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={index} className="text-center">
                <div
                  className="
            w-16 h-16 mx-auto
            rounded-full
            bg-[#AB9F7F]
            flex items-center justify-center
            text-white text-2xl
            "
                >
                  <Icon />
                </div>

                <h3 className="mt-6 font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {step.title}
                </h3>

                <p className="mt-4 text-[#716F61] leading-8 font-[Work_Sans]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust */}

      <section className="bg-[#F4E7CA] px-6 py-24">
        <h2
          className="
        text-center
        font-[Barlow_Condensed]
        text-5xl
        font-bold
        text-[#191F21]
        mb-14
        "
        >
          Why Clients Trust Naqvi Design Studio
        </h2>

        <div
          className="
        max-w-6xl mx-auto
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
        gap-6
        "
        >
          {trustPoints.map((item, index) => (
            <div
              key={index}
              className="
          bg-white
          rounded-2xl
          p-6
          shadow-md
          flex items-center gap-4
          hover:-translate-y-2
          hover:shadow-xl
          transition-all duration-500
          "
            >
              <FaArrowRight className="text-[#AB9F7F]" />

              <span className="font-[Barlow_Condensed] text-2xl text-[#191F21]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="bg-[#191F21] px-6 py-28 text-center">
        <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-white">
          Let's Build Something Extraordinary Together
        </h2>

        <p
          className="
        max-w-3xl mx-auto
        mt-6
        text-[#D1D5DB]
        text-lg
        leading-8
        font-[Work_Sans]
        "
        >
          Whether you're planning your dream home or your next commercial
          project, our team is ready to bring your ideas to life.
        </p>

        <Link
          to="/Contact_Us"
          className="inline-block mt-10 bg-[#AB9F7F] px-8 py-4 rounded-lg text-[#191F21] font-[Work_Sans] hover:bg-white transition-all duration-500"
        >
          Book Your Free Consultation
        </Link>
      </section>
    </>
  );
};

export default Services;
