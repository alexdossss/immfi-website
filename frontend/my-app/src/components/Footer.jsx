import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white py-20 h-auto flex flex-col md:flex-row justify-center md:gap-27 gap-12 items-center md:items-start text-center md:text-left">
      {/* Logo */}
      <img
        className="mr-0 md:mr-[20px] w-[200px] h-auto"
        src="/images/immfi-logo.png"
        alt="IMMFI Logo"
      />

      {/* Quick Navigation */}
      <div className="flex flex-col gap-6 montserrat text-[12px] font-semibold items-center md:items-start">
        <h1 className="montserrat text-[18px] font-semibold text-[#FFFFFF66]">
          Quick Navigation
        </h1>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/services">Services</Link>
      </div>

      {/* Contact Information */}
      <div className="flex flex-col gap-6 montserrat text-[12px] font-semibold items-center md:items-start">
        <h1 className="montserrat text-[18px] font-semibold text-[#FFFFFF66]">
          Contact Information
        </h1>
        <section className="flex gap-3 items-center">
          <img className="w-[20px] h-[20px]" src="/images/phone-call-logo.png" alt="Phone Logo" />
          <p>0921 281 6420</p>
        </section>
        <section className="flex gap-3 items-center">
          <img className="w-[20px] h-[20px]" src="/images/email-logo.png" alt="Email Logo" />
          <p>immfi1991@gmail.com</p>
        </section>
        <section className="flex gap-3 items-start">
          <img className="w-[20px] h-[20px]" src="/images/location-pin.png" alt="Location" />
          <p>
            1st Block, Dolores Homesite, <br />
            San Fernando City, Pampanga, <br />
            Philippines
          </p>
        </section>
      </div>

      {/* Support & Engagement */}
      <div className="flex flex-col gap-6 montserrat text-[12px] font-semibold items-center md:items-start">
        <h1 className="montserrat text-[18px] font-semibold text-[#FFFFFF66]">
          Support & Engagement
        </h1>
        <Link
          to="/donate"
          className="font-semibold text-[12px] text-white bg-[#004428] w-[168px] h-[37px] flex items-center justify-center gap-4 rounded-[20px]"
        >
          Donate Now
          <img src="/images/heart.png" alt="Donate Icon" className="w-[16px] h-[16px]" />
        </Link>
      </div>
    </footer>
  );
}
