import { useEffect, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa6";

const testimonials = [
  {
    name: "Ahmad Raza",
    city: "Bahawalpur",
    feedback:
      "Naqvi Design Studio transformed our house beautifully. The team was highly professional and responsive.",
  },
  {
    name: "Sarah Khan",
    city: "Lahore",
    feedback: "Their interior designs added a magical touch to our home.",
  },
  {
    name: "Zahra Sheikh",
    city: "Multan",
    feedback:
      "Impressed with the design and timely delivery of our office space. Highly recommended!",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(
        (previousIndex) => (previousIndex + 1) % testimonials.length,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="bg-[#F4E7CA] px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Section Label */}
        <p className="mb-3 text-center font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          Client Experiences
        </p>

        {/* Heading */}
        <h2 className="text-center font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] sm:text-5xl lg:text-6xl">
          What Our Clients Say
        </h2>

        {/* Divider */}
        <div className="mx-auto my-8 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Testimonial Card */}

        <div
          key={currentIndex}
          className="animate-fade mx-auto max-w-3xl rounded-2xl border border-[#AB9F7F]/20 bg-white p-8 text-center shadow-lg sm:p-12"
        >
          {/* Quote Icon */}
          <FaQuoteLeft className="mx-auto mb-6 text-4xl text-[#AB9F7F]" />

          {/* Feedback */}
          <p className="mb-8 font-[Work_Sans] text-lg italic leading-8 text-[#191F21] sm:text-xl">
            "{currentTestimonial.feedback}"
          </p>

          {/* Client Initial */}
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#AB9F7F] font-[Barlow_Condensed] text-2xl font-bold text-[#191F21]">
            {currentTestimonial.name.charAt(0)}
          </div>

          {/* Name */}
          <h4 className="font-[Barlow_Condensed] text-2xl font-semibold text-[#191F21]">
            {currentTestimonial.name}
          </h4>

          {/* City */}
          <p className="font-[Work_Sans] text-[#716F61]">
            {currentTestimonial.city}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
