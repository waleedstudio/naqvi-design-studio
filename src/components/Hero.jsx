import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#F4E7CA] flex items-center justify-center px-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-4xl text-center">
        {/* Small Label */}
        <p className="mb-4 font-[Work_Sans] text-xs sm:text-sm font-medium uppercase tracking-[0.35em] text-[#AB9F7F]">
          Architecture • Interior Design • Construction
        </p>

        {/* Main Heading */}
        <h1 className="font-[Barlow_Condensed] text-5xl font-bold uppercase tracking-wide text-[#191F21] sm:text-6xl lg:text-7xl">
          Naqvi Design Studio
        </h1>

        {/* Decorative Line */}
        <div className="mx-auto my-6 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Tagline */}
        <h2 className="mb-6 font-[Barlow_Condensed] text-2xl italic font-medium text-[#716F61] sm:text-3xl lg:text-4xl">
          Crafting Spaces. Inspiring Lives.
        </h2>

        {/* Description */}
        <p className="mx-auto max-w-3xl font-[Work_Sans] text-base leading-8 text-[#716F61] sm:text-lg lg:text-xl lg:leading-9">
          From concept to completion, we bring your vision to life through
          innovative architecture, elegant interior and exterior design, and
          dependable construction services. Every project is thoughtfully
          designed to reflect your lifestyle, aspirations, and lasting value.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/Portfolio"
            className="rounded-md bg-[#AB9F7F] px-8 py-3 font-[Work_Sans] font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-[#8C8568] hover:text-white hover:shadow-xl"
          >
            Explore Our Work
          </Link>

          <Link
            to="/Contact_Us"
            className="rounded-md border border-[#AB9F7F] px-8 py-3 font-[Work_Sans] font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-[#191F21] hover:text-white hover:shadow-xl"
          >
            Get a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
