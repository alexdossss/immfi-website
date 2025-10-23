import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white py-12 sm:py-16 md:py-20 w-full px-6 sm:px-10 flex justify-center">
      {/* Centered inner container keeps layout centered when zooming */}
      <div className="w-full max-w-[1200px] flex flex-col md:flex-row justify-center md:justify-between items-center md:items-start gap-8 md:gap-10">
        {/* Logo */}
        <div className="flex-shrink-0 mb-0 md:mb-0 flex justify-center md:justify-start">
          <img
            className="w-32 sm:w-40 md:w-48 h-auto"
            src="/images/immfi-logo.png"
            alt="IMMFI Logo"
          />
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-col gap-4 montserrat text-[13px] sm:text-[14px] font-semibold items-center md:items-start text-center md:text-left">
          <h1 className="montserrat text-[16px] sm:text-[18px] font-semibold text-[#FFFFFF66]">
            Quick Navigation
          </h1>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/services">Services</Link>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col gap-4 montserrat text-[13px] sm:text-[14px] font-semibold items-center md:items-start text-center md:text-left">
          <h1 className="montserrat text-[16px] sm:text-[18px] font-semibold text-[#FFFFFF66]">
            Contact Information
          </h1>
          <section className="flex gap-3 items-center">
            <img className="w-5 h-5" src="/images/phone-call-logo.png" alt="Phone Logo" />
            <p className="text-[13px]">0921 281 6420</p>
          </section>
          <section className="flex gap-3 items-center">
            <img className="w-5 h-5" src="/images/email-logo.png" alt="Email Logo" />
            <p className="text-[13px]">immfi1991@gmail.com</p>
          </section>
          <section className="flex gap-3 items-start text-[13px]">
            <img className="w-5 h-5 mt-1" src="/images/location-pin.png" alt="Location" />
            <p>
              1st Block, Dolores Homesite, <br />
              San Fernando City, Pampanga, <br />
              Philippines
            </p>
          </section>
        </div>

        {/* Support & Engagement */}
        <div className="flex flex-col gap-4 montserrat text-[13px] sm:text-[14px] font-semibold items-center md:items-start text-center md:text-left">
          <h1 className="montserrat text-[16px] sm:text-[18px] font-semibold text-[#FFFFFF66]">
            Support & Engagement
          </h1>
          <Link
            to="/donate"
            className="inline-flex items-center justify-center gap-3 bg-[#004428] text-white font-semibold px-4 py-2 rounded-full text-[13px] min-w-[140px]"
          >
            Donate Now
            <img src="/images/heart.png" alt="Donate Icon" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
