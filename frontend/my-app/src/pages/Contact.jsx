import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";

export default function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="w-full bg-[url('/images/contact-us-bg.png')] bg-cover bg-center bg-no-repeat flex flex-col items-center font-black py-30 px-10 mb-15 leading-[85px] relative">
        <div className="w-[1400px] text-center py-10">
          <AnimatedSection variant="fadeDown">
            <h2 className="text-[40px] montserrat font-bold text-[#2E7D32] mb-7">
              Contact Us
            </h2>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <p className="lato text-[20px] font-normal leading-[40px] tracking-[0.05em] text-[#004428] max-w-[900px] mx-auto">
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
      <div className="flex items-start justify-center pt-20 pb-30 gap-40">
        <AnimatedSection variant="fadeLeft">
          <section className="flex flex-col text-center items-center">
            <img src="/images/telephone_logo.png" className="h-[50px] mb-5" />
            <h1 className="montserrat text-[20px] font-semibold text-[#004428] mb-2">
              Call Us
            </h1>
            <p>(045) 961-28-42</p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="zoomIn">
          <section className="flex flex-col text-center items-center">
            <img src="/images/location_logo.png" className="h-[50px] mb-5" />
            <h1 className="montserrat text-[20px] font-semibold text-[#004428] mb-2">
              Visit Us
            </h1>
            <p>
              1st Block, Dolores Homesite, <br />
              San Fernando City, Pampanga
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="fadeRight">
          <section className="flex flex-col text-center items-center">
            <img src="/images/email_abt_logo.png" className="h-[50px] mb-5" />
            <h1 className="montserrat text-[20px] font-semibold text-[#004428] mb-2">
              Contact Us
            </h1>
            <p>immfi1991@gmail.com</p>
          </section>
        </AnimatedSection>
      </div>

      {/* Map Section */}
      <AnimatedSection variant="fadeUp">
        <div className="flex items-center justify-center pb-20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3853.1343248580333!2d120.67600028941042!3d15.040684794050362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f70fc5d49d6f%3A0xb0d012eef6bd3bc0!2sInocencio%20Magtoto%20Memorial%20Foundation%2C%20Inc.!5e0!3m2!1sen!2sph!4v1758544020062!5m2!1sen!2sph"
            width="950"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </AnimatedSection>

      {/* Inquiry Form Section */}
      <div className="flex justify-center items-start py-15 pb-50 gap-32">
        <AnimatedSection variant="fadeRight">
          <section>
            <h1 className="montserrat font-bold text-[30px] tracking-[0.05em] text-[#004428] mb-5">
              Inquire Here
            </h1>
            <p className="lato text-[20px] font-normal mb-5">
              You can also reach out through the forms, and <br />
              our team will get back to you as soon as <br />
              possible.
            </p>
            <p className="lato text-[20px] font-normal">
              Together, let’s continue making equal rights <br />
              and opportunities possible for every child.
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp">
          <section className="w-[425px]">
            <form className="flex flex-col gap-6 w-full max-w-[500px]">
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
                className="bg-[#004428] text-white font-semibold py-2 px-6 rounded-full w-[140px] montserrat text-[12px]"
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
