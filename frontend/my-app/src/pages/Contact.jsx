import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";

export default function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="w-full bg-[url('/images/contact-us-bg.png')] bg-cover bg-center bg-no-repeat flex flex-col items-center font-black py-30 px-4 sm:px-6 lg:px-10 mb-15 lg:leading-[85px] md:leading-[64px] sm:leading-[48px] leading-normal relative">
        <div className="w-full max-w-[1400px] px-4 sm:px-6 mx-auto text-center py-10">
          <AnimatedSection variant="fadeDown">
            <h2 className="text-[28px] sm:text-[34px] md:text-[40px] lg:text-[40px] montserrat font-bold text-[#2E7D32] mb-7 leading-tight">
              Contact Us
            </h2>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <p className="lato text-[14px] sm:text-[18px] font-normal leading-[1.6] tracking-[0.02em] text-[#004428] max-w-[900px] mx-auto">
              The Inocencio Magtoto Memorial Foundation, Inc. <br />
              (IMMFI) is here to listen, connect, and build an inclusive <br />
              community for children with disabilities. Whether you <br />
              have questions, want to know more about our programs, <br />
              or wish to partner with us, we’d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Section */}
      <div className="flex flex-row flex-wrap sm:flex-nowrap items-start justify-center pt-4 sm:pt-10 pb-8 sm:pb-12 gap-2 sm:gap-20 px-2 sm:px-10 mb-10">
        <AnimatedSection variant="fadeLeft">
          <section className="flex flex-col items-center text-center flex-1 min-w-[88px] max-w-[160px] sm:min-w-[120px] sm:max-w-[220px]">
            <img
              src="/images/telephone_logo.png"
              className="h-[20px] sm:h-[28px] md:h-[36px] lg:h-[40px] mb-1 sm:mb-2 md:mb-3"
            />
            <h1 className="montserrat text-[12px] sm:text-[14px] md:text-[18px] font-semibold text-[#004428] mb-1">
              Call Us
            </h1>
            <p className="text-[10px] sm:text-[12px] md:text-[14px]">(045) 961-28-42</p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="zoomIn">
          <section className="flex flex-col items-center text-center flex-1 min-w-[100px] max-w-[200px] sm:min-w-[120px] sm:max-w-[260px]">
            <img
              src="/images/location_logo.png"
              className="h-[20px] sm:h-[28px] md:h-[36px] lg:h-[40px] mb-1 sm:mb-2 md:mb-3"
            />
            <h1 className="montserrat text-[12px] sm:text-[14px] md:text-[18px] font-semibold text-[#004428] mb-1">
              Visit Us
            </h1>
            <p className="text-[10px] sm:text-[12px] md:text-[14px]">
              1st Block, Dolores Homesite, <br />
              San Fernando City, Pampanga
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="fadeRight">
          <section className="flex flex-col items-center text-center flex-1 min-w-[88px] max-w-[160px] sm:min-w-[120px] sm:max-w-[220px]">
            <img
              src="/images/email_abt_logo.png"
              className="h-[20px] sm:h-[28px] md:h-[36px] lg:h-[40px] mb-1 sm:mb-2 md:mb-3"
            />
            <h1 className="montserrat text-[12px] sm:text-[14px] md:text-[18px] font-semibold text-[#004428] mb-1">
              Contact Us
            </h1>
            <p className="text-[10px] sm:text-[12px] md:text-[14px]">immfi1991@gmail.com</p>
          </section>
        </AnimatedSection>
      </div>

      {/* Map Section */}
      <AnimatedSection variant="fadeUp">
        <div className="flex items-center justify-center pb-6 sm:pb-12 px-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3853.1343248580333!2d120.67600028941042!3d15.040684794050362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f70fc5d49d6f%3A0xb0d012eef6bd3bc0!2sInocencio%20Magtoto%20Memorial%20Foundation%2C%20Inc.!5e0!3m2!1sen!2sph!4v1758544020062!5m2!1sen!2sph"
            className="w-full max-w-[950px] h-[300px] sm:h-[400px] md:h-[500px]"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </AnimatedSection>

      {/* Inquiry Form Section */}
      <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start py-6 sm:py-12 pb-12 gap-8 sm:gap-12 px-4 sm:px-10">
        <AnimatedSection variant="fadeRight">
          <section className="max-w-[520px] text-center lg:text-left mx-auto lg:mx-0">
            <h1 className="montserrat font-bold text-[22px] sm:text-[28px] text-left tracking-[0.05em] text-[#004428] mb-4">
              Inquire Here
            </h1>
            <p className="lato text-[16px] sm:text-[18px] text-left font-normal mb-4">
              You can also reach out through the forms, and <br />
              our team will get back to you as soon as <br />
              possible.
            </p>
            <p className="lato text-[14px] sm:text-[16px] text-left font-normal">
              Together, let’s continue making equal rights <br />
              and opportunities possible for every child.
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp">
          <section className="w-full max-w-[425px] mx-auto lg:mx-0">
            <form className="flex flex-col gap-4 w-full max-w-[500px] mx-auto lg:mx-0">
              <input
                type="text"
                placeholder="Full Name"
                className="border border-[#004428] rounded-md px-4 py-2 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="border border-[#004428] rounded-md px-4 py-2 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Subject"
                className="border border-[#004428] rounded-md px-4 py-2 focus:outline-none"
              />
              <textarea
                placeholder="Message"
                rows="5"
                className="border border-[#004428] rounded-md px-4 py-2 focus:outline-none"
              ></textarea>

              <button
                type="submit"
                className="bg-[#004428] text-white font-semibold py-2 px-6 rounded-full w-[140px] montserrat text-[12px] mx-auto lg:mx-0"
              >
                Submit
              </button>
            </form>
          </section>
        </AnimatedSection>
      </div>

      <Footer />
    </div>
  );
}
