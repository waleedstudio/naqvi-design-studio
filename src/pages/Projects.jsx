import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaSearch, FaArrowRight } from "react-icons/fa";

// Project Images
import P1I1 from "../assets/Projects/MrSalmanResidence/1.jpg";
import P2I1 from "../assets/Projects/1KanalPlaza/1.jpg";
import P3I1 from "../assets/Projects/2KanalResidential/1.jpg";
import P4I1 from "../assets/Projects/5MarlaResidentialExterior/1.jpg";
import P5I8 from "../assets/Projects/4KanalResidentialAmbience/8.jpg";

const projects = [
  {
    slug: "mr-salman-residence",
    image: P1I1,
    title: "1.5 Kanal Residential",
    location: "Sialkot Cantt, Pakistan",
    year: "2026",
    category: ["Residential"],
  },
  {
    slug: "1-kanal-plaza",
    image: P2I1,
    title: "1 Kanal Plaza",
    location: "Multan, Pakistan",
    year: "2025",
    category: ["Commercial"],
  },
  {
    slug: "2-kanal-residential",
    image: P3I1,
    title: "2 Kanal Residential",
    location: "DHA Multan, Pakistan",
    year: "2025",
    category: ["Interior"],
  },
  {
    slug: "5-marla-residential-exterior",
    image: P4I1,
    title: "5 Marla Residential Exterior",
    location: "Grand Enclave, Multan, Pakistan",
    year: "2024",
    category: ["Exterior"],
  },
  {
    slug: "4-kanal-residential-ambience",
    image: P5I8,
    title: "4 Kanal Residential Ambience",
    location: "Cantt, Multan, Pakistan",
    year: "2024",
    category: ["Exterior", "Interior", "Renovation", "Residential"],
  },
];

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Interior",
  "Exterior",
  "Renovation",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const [searchQuery, setSearchQuery] = useState("");

  const [searchActive, setSearchActive] = useState(false);

  const searchRef = useRef(null);

  const filteredProjects = projects.filter((project) => {
    const searchText = searchQuery.toLowerCase();

    const categoryMatch =
      activeCategory === "All" || project.category.includes(activeCategory);

    const searchMatch =
      project.title.toLowerCase().includes(searchText) ||
      project.location.toLowerCase().includes(searchText) ||
      project.year.includes(searchText) ||
      project.category.some((category) =>
        category.toLowerCase().includes(searchText),
      );

    return categoryMatch && searchMatch;
  });

  const handleSearchButton = () => {
    setSearchActive(false);

    searchRef.current?.blur();
  };

  return (
    <>
      {/* HERO SECTION */}

      <section className="bg-[#F4E7CA] py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-[Barlow_Condensed] text-5xl md:text-6xl lg:text-7xl font-bold text-[#191F21]">
            Our Projects
          </h1>

          <p className="mt-6 font-[Work_Sans] text-lg md:text-xl leading-9 text-[#716F61]">
            Discover our collection of residential, commercial, interior,
            exterior, and renovation projects that demonstrate our passion for
            architecture, exceptional craftsmanship, and timeless design.
          </p>

          <Link
            to="/Contact_Us"
            className="inline-block mt-10 bg-[#AB9F7F] text-[#191F21] font-[Work_Sans] font-semibold px-8 py-4 rounded-lg transition-all duration-500 hover:bg-[#191F21] hover:text-white"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-[Barlow_Condensed] text-5xl font-bold text-[#191F21]">
            Building Spaces That Inspire
          </h2>

          <p className="mt-8 font-[Work_Sans] text-lg leading-8 text-[#716F61]">
            Every project reflects our commitment to innovation, quality,
            functionality, and timeless architectural design. From luxurious
            residences to modern commercial developments, our work is tailored
            to every client's unique vision.
          </p>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="bg-[#F4E7CA] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] mb-10">
            Find Your Project
          </h2>

          <div className="flex justify-center">
            <div
              className={`
              flex items-center bg-white rounded-full px-6 py-3 w-full max-w-xl
              transition-all duration-500 backdrop-blur-md
              ${
                searchActive
                  ? "border border-[#AB9F7F] shadow-[0_0_30px_rgba(171,159,127,0.45)]"
                  : "border border-transparent hover:border-[#AB9F7F]"
              }
              `}
            >
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onFocus={() => setSearchActive(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, location, category or year..."
                className="flex-1 outline-none bg-transparent font-[Work_Sans] text-[#191F21]"
              />
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleSearchButton}
                className="text-[#AB9F7F] text-xl hover:text-[#191F21] transition"
              >
                <FaSearch />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* CATEGORY FILTER */}
      <section className="bg-[#F4E7CA] pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-[Work_Sans] font-medium transition-all duration-300 ${activeCategory === category ? "bg-[#191F21] text-white" : "bg-white text-[#191F21] hover:bg-[#AB9F7F]"}`}
              >
                {category}
              </button>
            ))}
          </div>
          {/* PROJECT GRID */}
          <div className="flex flex-wrap justify-center gap-10">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 w-full md:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)]"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-[#191F21]/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="flex items-center gap-3 text-white px-7 py-3 rounded-lg font-[Work_Sans] font-semibold transition-all duration-500 translate-y-5"
                      >
                        View Project
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                  {/* PROJECT INFORMATION */}
                  <div className="p-6">
                    <h3 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-3 text-[#716F61]">
                      <FaMapMarkerAlt className="text-[#AB9F7F]" />

                      <span className="font-[Work_Sans] text-sm">
                        {project.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <h3 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21]">
                  No Projects Found
                </h3>

                <p className="mt-3 font-[Work_Sans] text-[#716F61]">
                  Try searching with another keyword.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      {/* WHY CHOOSE US */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21] text-center mb-16">
            Why Choose Naqvi Design Studio?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Creative Architectural Solutions",
                description:
                  "We transform ideas into elegant architectural designs that balance aesthetics, functionality, and sustainability.",
              },

              {
                title: "Personalized Design Approach",
                description:
                  "Every project is carefully tailored according to our client's vision, lifestyle, and long-term goals.",
              },

              {
                title: "Experienced Professionals",
                description:
                  "Our architects, designers, and engineers work together to deliver exceptional results.",
              },

              {
                title: "Premium Quality Standards",
                description:
                  "From planning to execution, we maintain high standards of quality and craftsmanship.",
              },

              {
                title: "Transparent Communication",
                description:
                  "We keep our clients informed throughout every stage of the project.",
              },

              {
                title: "Timely Project Delivery",
                description:
                  "Professional planning and management help us complete projects efficiently.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#F4E7CA] rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
              >
                <h3 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21] mb-5">
                  {item.title}
                </h3>
                <p className="font-[Work_Sans] text-[#716F61] leading-8">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}

      <section className="bg-[#191F21] py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-white mb-8">
            Ready To Build Your Dream Project?
          </h2>
          <p className="font-[Work_Sans] text-xl leading-9 text-[#D1D5DB] mb-10">
            Whether you're planning a luxury residence, commercial building,
            interior transformation, or renovation, our team is ready to bring
            your vision to life.
          </p>
          <Link
            to="/Contact_Us"
            className="inline-block bg-[#AB9F7F] text-[#191F21] font-[Work_Sans] font-semibold text-lg px-8 py-4 rounded-lg transition-all duration-500 hover:bg-white"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
};

export default Projects;
