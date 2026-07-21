const reasons = [
  "Experienced Team of Architects & Designers",
  "End-to-End Project Management",
  "On-Time & Within Budget Delivery",
  "Client-Centric & Collaborative Process",
  "Creative, Functional & Aesthetic Solutions",
];

const Choose = () => {
  return (
    <section className="bg-[#F4E7CA] px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Label */}
        <p className="mb-3 text-center font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          Our Advantage
        </p>

        {/* Heading */}
        <h2 className="text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21] md:text-6xl">
          Why Choose Us
        </h2>

        {/* Divider */}
        <div className="mx-auto my-6 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Description */}
        <p className="mx-auto mb-14 max-w-3xl text-center font-[Work_Sans] text-lg leading-8 text-[#716F61]">
          We combine creativity, technical expertise, and thoughtful planning to
          deliver spaces that are beautiful, functional, and built to last.
        </p>

        {/* Reasons */}
        <div className="flex flex-col items-center gap-5">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="group flex w-full max-w-3xl items-center rounded-xl border border-[#AB9F7F]/20 bg-white px-6 py-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="mr-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E7CA]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="#AB9F7F"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </div>

              {/* Text */}
              <p className="font-[Work_Sans] text-base font-medium text-[#191F21] sm:text-lg">
                {reason}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <p className="mt-14 text-center font-[Work_Sans] text-lg italic leading-8 text-[#716F61] md:text-xl">
          We don't just design buildings - we craft environments that inspire,
          comfort, and empower.
        </p>
      </div>
    </section>
  );
};

export default Choose;
