import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-[#F4F6F3]">
      <div className="flex flex-col justify-center items-center py-20 px-10">
        <div className="w-[1400px]">
          {/* Title */}
          <AnimatedSection variant="fadeUp">
            <h2 className="text-[40px] montserrat font-bold text-[#2E7D32] mb-8 mt-10">
              About IMMFI
            </h2>
          </AnimatedSection>

          {/* Hero Image */}
          <AnimatedSection variant="fadeUp">
            <img
              src="/images/hero-about.png"
              alt="About us cover Image"
              className="w-full h-auto object-cover mb-15"
            />
          </AnimatedSection>

          {/* Three-column About text */}
          <AnimatedSection variant="fadeUp">
            <section className="flex gap-20 leading-[33px] lato mb-20">
              <div className="w-[384px]">
                <p>
                  The Inocencio Magtoto Memorial Foundation, Inc. (IMMFI) is a
                  non-stock, nonprofit institution dedicated to addressing
                  childhood disability concerns in Pampanga. It was established
                  on November 16, 1991, by the family of the late Inocencio
                  Magtoto to carry out his dream of equal rights and
                  opportunities in life, especially for the poor, deprived, and
                  underprivileged.
                </p>
              </div>
              <div className="w-[355px]">
                <p>
                  That same year, IMMFI was duly registered with the Securities
                  and Exchange Commission and later recognized as a donee
                  institution by the Bureau of Internal Revenue. In 1997, it was
                  granted a license by the Department of Social Welfare and
                  Development, further solidifying its credibility and
                  commitment to service.
                </p>
              </div>
              <div className="w-[390px]">
                <p>
                  Today, IMMFI is accredited by local government units as a
                  developmental NGO and actively responds to disability
                  concerns. It is a founding member of local and regional NGO
                  networks, a partner in national civil society groups, and an
                  accredited collaborator with various government agencies.
                </p>
              </div>
            </section>
          </AnimatedSection>

          {/* Stats Section */}
          <AnimatedSection variant="fadeUp">
            <section className="flex justify-center items-start py-20 gap-60">
              <div className="flex flex-col justify-center items-center text-center">
                <img src="/images/book-logo.png" alt="Book Logo" className="w-[60px] h-[60px] mb-3" />
                <h1 className="montserrat font-semibold text-[40px] tracking-[0.05em] mb-2 text-[#004428]">500+</h1>
                <p className="montserrat text-[17px] tracking-[0.05em]">children supported <br /> in education</p>
              </div>

              <div className="flex flex-col justify-center items-center text-center">
                <img src="/images/school-logo.png" alt="School Logo" className="w-[60px] h-[60px] mb-3" />
                <h1 className="montserrat font-semibold text-[40px] tracking-[0.05em] mb-2 text-[#004428]">25+</h1>
                <p className="montserrat text-[17px] tracking-[0.05em]">school & NGO <br /> partners</p>
              </div>

              <div className="flex flex-col justify-center items-center text-center">
                <img src="/images/family-logo.png" alt="Family Logo" className="w-[60px] h-[60px] mb-3" />
                <h1 className="montserrat font-semibold text-[40px] tracking-[0.05em] mb-2 text-[#004428]">300+</h1>
                <p className="montserrat text-[17px] tracking-[0.05em]">families provided <br /> medical and therapy <br /> assistance</p>
              </div>

              <div className="flex flex-col justify-center items-center text-center">
                <img src="/images/time-logo.png" alt="Time Logo" className="w-[60px] h-[60px] mb-3" />
                <h1 className="montserrat font-semibold text-[40px] tracking-[0.05em] mb-2 text-[#004428]">30+</h1>
                <p className="montserrat text-[17px] tracking-[0.05em]">years serving the <br /> community</p>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </div>

      {/* Mission / Vision */}
      <AnimatedSection variant="fadeUp">
        <div className="w-full h-[600px] bg-[url('/images/about-us-bg.png')] bg-cover bg-center bg-no-repeat flex justify-center items-center gap-60 font-black py-40 px-10 leading-[85px] mb-5 relative">
          <section className="text-center">
            <h1 className="montserrat text-[40px] tracking-[0.05em] text-[#004428]">Mission</h1>
            <p className="lato text-[20px] leading-[40px] font-normal">
              Mainstream persons with disability in <br /> the Philippine society.
            </p>
          </section>
          <section className="text-center">
            <h1 className="montserrat text-[40px] tracking-[0.05em] text-[#004428]">Vision</h1>
            <p className="lato text-[20px] leading-[40px] font-normal">
              An inclusive society where persons with disability <br /> enjoy equal rights and opportunities.
            </p>
          </section>
        </div>
      </AnimatedSection>

      {/* Board of Trustees */}
      <div className="flex flex-col justify-center items-center py-55 px-10">
        <AnimatedSection variant="fadeUp">
          <section className="flex flex-col justify-center items-center mb-27">
            <h1 className="montserrat text-[40px] font-bold text-[#004428]">Board of Trustees</h1>
            <p>Meet the people who uphold our mission and values</p>
          </section>
        </AnimatedSection>

        {/* First Row */}
        <motion.div
          className="flex gap-20 mb-30"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.3 }}
        >
          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Ruben_Sy.png" alt="Ruben Sy" className="w-[300px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[250px]">
                <h1 className="montserrat text-[14px] font-bold tracking-[0.05em] text-white">Chairman of the Board</h1>
                <p className="lato text-[15px] font-medium italic tracking-[0.05em] text-white">Engr. Ruben A. Sy</p>
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Clarita_Magtoto.png" alt="Clarity Magtoto" className="w-[300px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[250px]">
                <h1 className="montserrat text-[14px] font-bold tracking-[0.05em] text-white">President/CEO</h1>
                <p className="lato text-[15px] font-medium italic tracking-[0.05em] text-white">Ms. Clarita L. Magtoto</p>
              </div>
            </section>
          </AnimatedSection>
        </motion.div>

        {/* Second Row */}
        <motion.div
          className="flex gap-25"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.3 }}
        >
          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Lord_david.png" alt="Lord David" className="w-[280px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[230px]">
                <h1 className="montserrat text-[13px] font-bold tracking-[0.05em] text-white">Vice President</h1>
                <p className="lato text-[14px] font-medium italic tracking-[0.05em] text-white">Mr. Lord M. David</p>
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Melissa_Sanchez.png" alt="Melissa Sanchez" className="w-[280px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[230px]">
                <h1 className="montserrat text-[13px] font-bold tracking-[0.05em] text-white">Secretary</h1>
                <p className="lato text-[14px] font-medium italic tracking-[0.05em] text-white">Ms. Melissa S. Sanchez</p>
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Maria_Ninette.png" alt="Maria Ninette" className="w-[280px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[230px]">
                <h1 className="montserrat text-[13px] font-bold tracking-[0.05em] text-white">Treasurer</h1>
                <p className="lato text-[14px] font-medium italic tracking-[0.05em] text-white">Ms. Maria Ninette M. Roa</p>
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection variant="fadeUp">
            <section>
              <img src="/images/board_images/Elanor_Mangahas.png" alt="Elanor Mangahas" className="w-[280px] h-auto" />
              <div className="bg-[#004428] rounded-tr-[20px] rounded-bl-[20px] py-4 px-6 w-[230px]">
                <h1 className="montserrat text-[13px] font-bold tracking-[0.05em] text-white">Auditor</h1>
                <p className="lato text-[14px] font-medium italic tracking-[0.05em] text-white">Dr. Eleanor C. Mangahas</p>
              </div>
            </section>
          </AnimatedSection>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
