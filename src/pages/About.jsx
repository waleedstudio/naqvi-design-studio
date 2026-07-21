import ArchitectureStudio from "../assets/About/ArchitectureStudio.jpg";
import { Link } from "react-router-dom";

import {
  FaLightbulb,
  FaBuilding,
  FaAward,
  FaClipboardCheck,
  FaPenRuler,
  FaHammer,
  FaCircleCheck,
} from "react-icons/fa6";

const Philosophies = [
  {
    title: "Innovation",
    icon: FaLightbulb,
    description:
      "We combine creativity, modern technology, and architectural expertise to develop unique solutions that stand out.",
  },
  {
    title: "Functionality",
    icon: FaBuilding,
    description:
      "Every design is carefully planned to ensure comfort, efficiency, and practical use while maintaining aesthetic excellence.",
  },
  {
    title: "Quality",
    icon: FaAward,
    description:
      "We focus on premium materials, attention to detail, and exceptional craftsmanship to deliver lasting value.",
  },
];

const Statements = [
  {
    title: "Our Mission",
    description:
      "Our mission is to create beautifully designed spaces that enhance the way people live, work, and experience their surroundings through innovative and sustainable design solutions.",
    dark: false,
  },
  {
    title: "Our Vision",
    description:
      "To become a trusted name in architecture and design by delivering exceptional spaces that inspire, connect, and leave a lasting impression.",
    dark: true,
  },
];

const Processes = [
  {
    title: "Consultation",
    icon: FaClipboardCheck,
    description:
      "Understanding your goals, requirements, budget, and design preferences before beginning the project.",
  },
  {
    title: "Planning & Design",
    icon: FaPenRuler,
    description:
      "Developing concepts, layouts, and detailed designs that balance creativity with functionality.",
  },
  {
    title: "Execution",
    icon: FaHammer,
    description:
      "Managing construction and implementation with attention to quality, timelines, and details.",
  },
  {
    title: "Final Delivery",
    icon: FaCircleCheck,
    description:
      "Delivering a complete space that reflects your vision and exceeds expectations.",
  },
];

const About = () => {
  return (
    <div>
      {/* Hero */}

      <section className="bg-[#F4E7CA] px-6 py-28 text-center">
        <p className="mb-4 font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          About Us
        </p>

        <h1 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] sm:text-5xl lg:text-7xl">
          About Naqvi Design Studio
        </h1>

        <p className="mx-auto mt-6 max-w-4xl font-[Work_Sans] text-lg leading-8 text-[#716F61] sm:text-xl">
          Creating timeless spaces through innovative architecture, thoughtful
          design, and exceptional craftsmanship.
        </p>
      </section>

      {/* Who We Are */}

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <img
            src={ArchitectureStudio}
            alt="Naqvi Design Studio Architecture"
            className="h-[450px] w-full rounded-3xl object-cover shadow-xl sm:h-[550px]"
          />

          <div>
            <p className="mb-3 font-[Work_Sans] text-sm uppercase tracking-[0.3em] text-[#AB9F7F]">
              Our Story
            </p>

            <h2 className="mb-6 font-[Barlow_Condensed] text-5xl font-bold text-[#191F21]">
              Who We Are
            </h2>

            <div className="space-y-6 font-[Work_Sans] text-lg leading-8 text-[#716F61]">
              <p>
                Naqvi Design Studio is an architecture, interior design, and
                construction firm dedicated to creating spaces that combine
                creativity, functionality, and elegance.
              </p>

              <p>
                We believe every space has a story, and our goal is to transform
                our clients' ideas into inspiring environments that reflect
                their lifestyle, personality, and vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}

      <section className="bg-[#F4E7CA] px-6 py-24">
        <p className="text-center font-[Work_Sans] text-sm uppercase tracking-[0.3em] text-[#AB9F7F]">
          Our Approach
        </p>

        <h2 className="mt-3 text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] lg:text-6xl">
          Our Design Philosophy
        </h2>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          {Philosophies.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-3xl bg-white p-8 text-center shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <Icon className="mx-auto mb-6 text-4xl text-[#AB9F7F]" />

                <h3 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {item.title}
                </h3>

                <p className="mt-4 font-[Work_Sans] leading-8 text-[#716F61]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Vision */}

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          {Statements.map((item, index) => (
            <div
              key={index}
              className={`rounded-3xl p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                item.dark
                  ? "bg-[#191F21] text-white"
                  : "bg-[#F4E7CA] text-[#191F21]"
              }`}
            >
              <h3 className="font-[Barlow_Condensed] text-4xl font-bold">
                {item.title}
              </h3>

              <div className="my-6 h-1 w-20 rounded-full bg-[#AB9F7F]" />

              <p className="font-[Work_Sans] text-lg leading-8">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}

      <section className="bg-[#F4E7CA] px-6 py-24">
        <h2 className="text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] lg:text-6xl">
          Our Design Process
        </h2>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {Processes.map((process, index) => {
            const Icon = process.icon;

            return (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#AB9F7F] text-2xl text-white shadow-lg">
                  <Icon />
                </div>

                <h3 className="mt-6 font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {process.title}
                </h3>

                <div className="mx-auto my-4 h-[3px] w-12 bg-[#AB9F7F]" />

                <p className="font-[Work_Sans] leading-8 text-[#716F61]">
                  {process.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#191F21] px-6 py-28 text-center">
        <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          Let's Create Something Extraordinary
        </h2>

        <p className="mx-auto mt-6 max-w-3xl font-[Work_Sans] text-lg leading-8 text-gray-300">
          Have a vision for your dream space? Let Naqvi Design Studio transform
          your ideas into a beautifully designed reality.
        </p>

        <Link
          to="/Contact_Us"
          className="mt-10 inline-block rounded-lg bg-[#AB9F7F] px-8 py-4 font-[Work_Sans] text-[#191F21] transition-all duration-500 hover:bg-white"
        >
          Get Free Consultation
        </Link>
      </section>
    </div>
  );
};

export default About;
