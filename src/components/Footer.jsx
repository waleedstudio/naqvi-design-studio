import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/About",
    },
    {
      name: "Services",
      path: "/Services",
    },
    {
      name: "Portfolio",
      path: "/Portfolio",
    },
    {
      name: "Privacy Policy",
      path: "/Privacy_Policy",
    },
    {
      name: "Terms & Conditions",
      path: "/Terms-&-Conditions",
    },
    {
      name: "Contact Us",
      path: "/Contact_Us",
    },
  ];

  return (
    <footer className="bg-[#191F21] px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Section */}

        <div className="flex flex-col items-center justify-between gap-8 border-b border-[#AB9F7F]/30 pb-10 md:flex-row">
          {/* Brand */}

          <div className="text-center md:text-left">
            <Link
              to="/"
              className="font-[Barlow_Condensed] text-3xl font-bold text-[#AB9F7F]"
            >
              Naqvi Design Studio
            </Link>

            <p className="mt-3 max-w-sm font-[Work_Sans] text-sm leading-6 text-gray-300">
              Crafting elegant spaces through innovative architecture, timeless
              interiors, and exceptional craftsmanship.
            </p>
          </div>

          {/* Social Icons */}

          <div className="flex gap-5">
            <a
              href="https://www.instagram.com/naqvidesignstudio_110/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#AB9F7F] text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#AB9F7F] text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#AB9F7F] text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 py-8">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="font-[Work_Sans] text-sm text-gray-300 transition-colors duration-300 hover:text-[#AB9F7F]"
            >
              {link.name}
            </Link>
          ))}
        </div>
        {/* Copyright */}
        <div className="text-center">
          <p className="font-[Work_Sans] text-sm text-gray-400">
            © 2026{" "}
            <span className="font-semibold text-[#AB9F7F]">
              Naqvi Design Studio
            </span>
            . All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
