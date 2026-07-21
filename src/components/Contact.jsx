import { Link } from "react-router-dom";
import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";

const contactDetails = [
  {
    title: "Office",
    detail: "Siddique Trade Center Opposite Gulberg Galleria, Gulberg-3, Lahore",
    icon: FaLocationDot,
  },
  {
    title: "Phone",
    detail: "+92300-7532299",
    icon: FaPhone,
  },
  {
    title: "Email",
    detail: "zufeen.naqvi110@gmail.com",
    icon: FaEnvelope,
  },
];

const Contact = () => {
  return (
    <section className="bg-[#F4E7CA] px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Section Label */}
        <p className="mb-3 text-center font-[Work_Sans] text-sm uppercase tracking-[0.35em] text-[#AB9F7F]">
          Get In Touch
        </p>

        {/* Heading */}
        <h2 className="text-center font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] sm:text-5xl lg:text-6xl">
          Let's Build Your Dream Together
        </h2>

        {/* Divider */}
        <div className="mx-auto my-8 h-[2px] w-24 rounded-full bg-[#AB9F7F]" />

        {/* Contact Information Card */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#AB9F7F]/20 bg-white p-6 shadow-lg sm:p-10">
          <div className="space-y-8">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4E7CA]">
                    <Icon className="h-6 w-6 text-[#AB9F7F]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-[Barlow_Condensed] text-2xl font-semibold text-[#191F21]">
                    {item.title}
                  </h3>

                  {/* Detail */}
                  <p className="font-[Work_Sans] text-[#716F61] sm:ml-2">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/Contact_Us"
            className="rounded-md bg-[#AB9F7F] px-8 py-3 font-[Work_Sans] font-medium text-[#191F21] transition-all duration-300 hover:-translate-y-1 hover:bg-[#8C8568] hover:text-white hover:shadow-xl"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;
