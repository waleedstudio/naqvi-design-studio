import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

const Details = [
  {
    icon: FaMapMarkerAlt,
    title: "Office",
    description: [
      "Siddique Trade Center,",
      "Opposite Gulberg Galleria,",
      "Gulberg III, Lahore",
    ],
  },
  {
    icon: FaPhone,
    title: "Phone",
    description: ["+923007532299"],
  },
  {
    icon: FaEnvelope,
    title: "Email",
    description: ["waleedrasheed107@gmail.com"],
  },
  {
    icon: FaClock,
    title: "Business Hours",
    description: ["Monday - Saturday", "9:00 AM - 6:00 PM"],
  },
];

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F4E7CA] px-6 py-28 text-center">
        <h1 className="font-[Barlow_Condensed] text-5xl sm:text-6xl lg:text-7xl font-bold text-[#191F21]">
          Let's Build Your Dream Together
        </h1>

        <p className="mx-auto mt-6 max-w-3xl font-[Work_Sans] text-lg sm:text-xl leading-9 text-[#716F61]">
          Have questions or planning a new project? We'd love to hear from you.
        </p>
      </section>

      {/* Introduction */}
      <section className="bg-white px-6 py-24">
        <h2 className="text-center font-[Barlow_Condensed] text-4xl sm:text-5xl font-bold text-[#191F21]">
          Let's Turn Your Ideas Into Reality
        </h2>

        <p className="mx-auto mt-8 max-w-4xl text-center font-[Work_Sans] text-lg leading-8 text-[#716F61]">
          Whether you're building a new home, renovating an existing property,
          or designing a commercial space, our team is ready to help.
        </p>

        <p className="mx-auto mt-4 max-w-4xl text-center font-[Work_Sans] text-lg leading-8 text-[#716F61]">
          Contact us today to schedule a free consultation and take the first
          step toward creating a space that reflects your vision and lifestyle.
        </p>
      </section>

      {/* Contact Details */}
      <section className="bg-[#F4E7CA] px-6 py-24">
        <h2 className="mb-16 text-center font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21]">
          Get In Touch
        </h2>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {Details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <div
                key={index}
                className="group flex min-h-[320px] flex-col items-center rounded-3xl border border-[#E7D8B6] bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#AB9F7F] hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E7CA] transition-all duration-500 group-hover:bg-[#AB9F7F] group-hover:scale-110">
                  <Icon className="text-2xl text-[#AB9F7F] transition-all duration-500 group-hover:text-white" />
                </div>
                <h3 className="mt-6 font-[Barlow_Condensed] text-3xl font-bold text-[#191F21]">
                  {detail.title}
                </h3>
                <div className="my-4 h-[2px] w-14 bg-[#AB9F7F]"></div>
                <div className="space-y-2">
                  {detail.description.map((item, index) => (
                    <p
                      key={index}
                      className="font-[Work_Sans] text-[15px] leading-7 text-[#716F61]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Contact Form */}
      <section className="bg-white px-6 py-24">
        <h2 className="mb-12 text-center font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-[#191F21]">
          Send Us A Message
        </h2>

        <div className="mx-auto max-w-4xl rounded-3xl bg-[#F4E7CA] p-6 sm:p-10 shadow-lg">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {[
              "Full Name",
              "Phone Number",
              "Email",
              "Project Type",
              "Budget",
              "Project Location",
            ].map((placeholder, index) => (
              <input
                key={index}
                type="text"
                placeholder={placeholder}
                className="rounded-lg border border-[#D8C7A4] bg-white px-4 py-3 font-[Work_Sans] text-[#191F21] outline-none transition-all focus:border-[#AB9F7F] focus:ring-2 focus:ring-[#AB9F7F]/20"
              />
            ))}
            <div className="md:col-span-2">
              <textarea
                rows="5"
                placeholder="Tell Us About Your Project..."
                className="w-full resize-none rounded-xl border border-[#D8C7A4] bg-white px-5 py-4 font-[Work_Sans] outline-none transition-all focus:border-[#AB9F7F] focus:ring-2 focus:ring-[#AB9F7F]/20"
              ></textarea>
            </div>
            <div className="text-center md:col-span-2">
              <button className="rounded-xl bg-[#191F21] px-10 py-4 font-[Work_Sans] text-lg font-semibold text-white transition-all duration-500 hover:bg-[#AB9F7F] hover:text-[#191F21]">
                Request Consultation
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[#F4E7CA] px-6 py-20">
        <h2 className="mb-8 text-center font-[Barlow_Condensed] text-5xl font-bold text-[#191F21]">
          Find Our Location
        </h2>

        <div className="mx-auto h-[450px] max-w-6xl overflow-hidden rounded-3xl border border-[#D8C7A4] shadow-lg">
          <iframe
            title="Naqvi Design Studio Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13603.013849219404!2d74.33404326438901!3d31.53093054952561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904e4b214ccb7%3A0x2b348091b1edbca6!2sSiddique%20Trade%20Center!5e0!3m2!1sen!2s!4v1783566205555!5m2!1sen!2s"
            className="h-full w-full"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#191F21] px-6 py-28 text-center">
        <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-white">
          Ready To Start Your Project?
        </h2>
        <p className="mx-auto mt-6 max-w-3xl font-[Work_Sans] text-lg leading-9 text-[#D1D5DB]">
          Book your FREE consultation today and let our experts help transform
          your ideas into beautifully designed spaces.
        </p>
        <Link
          to="/Contact_Us"
          className="mt-10 inline-block rounded-lg bg-[#AB9F7F] px-8 py-4 font-[Work_Sans] text-lg font-semibold text-[#191F21] transition-all duration-500 hover:bg-white"
        >
          Book Free Consultation
        </Link>
      </section>
    </>
  );
};

export default Contact;
