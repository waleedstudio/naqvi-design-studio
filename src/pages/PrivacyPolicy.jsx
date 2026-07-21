import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F4E7CA] px-6 py-28 text-center">
        <h1 className="font-[Barlow_Condensed] text-5xl sm:text-6xl lg:text-7xl font-bold text-[#191F21] mb-6">
          Privacy Policy
        </h1>

        <p className="mx-auto max-w-4xl font-[Work_Sans] text-lg sm:text-xl text-[#716F61] leading-9">
          Your privacy matters to us. Learn how Naqvi Design Studio collects,
          uses, and protects your information.
        </p>
      </section>

      {/* Privacy Content */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-[Barlow_Condensed] text-3xl font-bold text-[#191F21] mb-2">
            Effective Date
          </h2>

          <p className="font-[Work_Sans] text-lg font-medium text-[#AB9F7F] mb-12">
            January 01, 2026
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Introduction
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            At Naqvi Design Studio, we value your trust and are committed to
            protecting your personal information. This Privacy Policy explains
            how we collect, use, store, and safeguard information when you visit
            our website or use our architectural, interior design, and
            construction services.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Information We Collect
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-5">
            We may collect the following information when you contact us or
            request our services:
          </p>

          <ul className="list-disc list-inside font-[Work_Sans] text-lg text-[#716F61] space-y-2 mb-10">
            <li>Name</li>
            <li>Phone Number</li>
            <li>Email Address</li>
            <li>Project Location</li>
            <li>Project Requirements and Details</li>
          </ul>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            We may also collect basic website usage information such as browser
            type, device information, and pages visited to improve website
            performance and user experience.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            How We Use Your Information
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-5">
            Your information may be used for the following purposes:
          </p>

          <ul className="list-disc list-inside font-[Work_Sans] text-lg text-[#716F61] space-y-2 mb-10">
            <li>Responding to inquiries</li>
            <li>Scheduling consultations</li>
            <li>Preparing project quotations</li>
            <li>Improving our services</li>
            <li>Communicating project updates</li>
          </ul>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Data Protection
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            We implement appropriate technical and organizational security
            measures to protect your personal information from unauthorized
            access, disclosure, alteration, or destruction.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Project Information Confidentiality
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            We respect the confidentiality of our clients' project information,
            including architectural drawings, design concepts, floor plans,
            budgets, and other project-related details. Client information will
            not be shared with third parties without permission unless required
            by law.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Third-Party Services
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-5">
            Our website may use trusted third-party services to improve
            functionality and user experience, including:
          </p>

          <ul className="list-disc list-inside font-[Work_Sans] text-lg text-[#716F61] space-y-2 mb-10">
            <li>Google Maps</li>
            <li>Google Analytics</li>
            <li>WhatsApp</li>
            <li>Email Services</li>
          </ul>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            These third-party providers maintain their own privacy policies. We
            recommend reviewing their policies before using their services.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Cookies
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            Our website may use cookies to improve browsing experience, remember
            user preferences, and analyze website traffic. You can disable
            cookies through your browser settings, although some website
            features may not function properly.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Your Rights
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-5">
            You have the right to request:
          </p>

          <ul className="list-disc list-inside font-[Work_Sans] text-lg text-[#716F61] space-y-2 mb-10">
            <li>Access to your information</li>
            <li>Update your information</li>
            <li>Delete your information</li>
          </ul>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8 mb-10">
            To exercise these rights, please contact us through the details
            provided on our Contact Us page.
          </p>

          <h2 className="font-[Barlow_Condensed] text-4xl font-bold text-[#191F21] mb-5">
            Changes to This Policy
          </h2>

          <p className="font-[Work_Sans] text-lg text-[#716F61] leading-8">
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, legal requirements, or website
            functionality. The latest version will always be available on this
            page.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#191F21] px-6 py-24 text-center">
        <h2 className="font-[Barlow_Condensed] text-5xl lg:text-6xl font-bold text-white mb-6">
          Questions About Our Privacy Policy?
        </h2>

        <p className="max-w-3xl mx-auto font-[Work_Sans] text-lg sm:text-xl text-[#D1D5DB] leading-9 mb-10">
          If you have any questions about how we collect, use, or protect your
          information, feel free to contact our team for assistance.
        </p>

        <Link
          to="/Contact_Us"
          className="inline-block bg-[#AB9F7F] text-[#191F21] font-[Work_Sans] text-lg font-semibold px-8 py-4 rounded-lg transition-all duration-500 hover:bg-white"
        >
          Contact Us
        </Link>
      </section>
    </>
  );
};

export default PrivacyPolicy;
