import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import Logo from "../assets/NDS Logo.png";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/About" },
  { name: "SERVICES", path: "/Services" },
  { name: "PORTFOLIO", path: "/Portfolio" },
  { name: "PROJECTS", path: "/project" },
  { name: "CONTACT", path: "/Contact_Us" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#AB9F7F]/20 bg-[#F4E7CA]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={Logo}
            alt="Naqvi Design Studio Logo"
            className="h-12 w-auto lg:h-14 transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative font-[Work_Sans] text-sm font-medium tracking-[0.18em] uppercase transition-all duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-[#AB9F7F] after:transition-all after:duration-300 ${
                  isActive
                    ? "text-[#AB9F7F] after:w-full"
                    : "text-[#191F21] after:w-0 hover:text-[#AB9F7F] hover:after:w-full"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/Contact_Us"
            className="rounded-md bg-[#AB9F7F] px-6 py-3 font-[Work_Sans] text-sm font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8C8568] hover:text-white hover:shadow-lg"
          >
            Book Consultation
          </Link>

          <Link
            to="/Contact_Us"
            className="rounded-md border border-[#AB9F7F] px-6 py-3 font-[Work_Sans] text-sm font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#AB9F7F] hover:text-white hover:shadow-lg"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-[#191F21] transition hover:text-[#AB9F7F]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? (
            <HiOutlineX size={30} />
          ) : (
            <HiOutlineMenuAlt3 size={30} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          menuOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="border-t border-[#AB9F7F]/20 bg-[#F4E7CA] px-6 py-6">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-[Work_Sans] text-sm tracking-[0.15em] uppercase transition duration-300 ${
                    isActive
                      ? "text-[#AB9F7F]"
                      : "text-[#191F21] hover:text-[#AB9F7F]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <Link
              to="/Contact_Us"
              onClick={() => setMenuOpen(false)}
              className="rounded-md bg-[#AB9F7F] px-6 py-3 text-center font-[Work_Sans] font-medium text-[#191F21] transition duration-300 hover:bg-[#8C8568] hover:text-white"
            >
              Book Consultation
            </Link>

            <Link
              to="/Contact_Us"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-[#AB9F7F] px-6 py-3 text-center font-[Work_Sans] font-medium text-[#191F21] transition duration-300 hover:bg-[#AB9F7F] hover:text-white"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;