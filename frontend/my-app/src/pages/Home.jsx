import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection"; 

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="w-full h-[985px] bg-[url('/images/homepage-background.png')] bg-cover bg-center bg-no-repeat flex flex-col items-center font-black pt-40 px-10 leading-[85px] relative">
        <AnimatedSection variant="fadeDown">
          <h2 className="merriweather text-[65px] text-[#2E7D32] tracking-[0.05em] text-center">
            Linking Communities <br />
            For Equal Opportunities
          </h2>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp">
          <p className="lato text-center text-[15px] max-w-[900px] leading-relaxed mt-6">
            Inspired by a dream of equal rights and opportunities in life—especially <br />
            for the poor, deprived, and underprivileged.
          </p>
        </AnimatedSection>

        <AnimatedSection variant="zoomIn">
          <section className="-mt-39">
            <img
              className="w-[1140px] h-auto"
              src="/images/hero-image-homepage.png"
              alt="Hero"
            />
          </section>
        </AnimatedSection>
      </section>

      {/* Mission Section */}
      <section className="bg-white relative z-10 justify-center items-center pt-65 pb-40 px-10">
        <section className="text-center flex flex-row justify-center items-center mb-80">
          <AnimatedSection variant="fadeLeft">
            <h1 className="montserrat font-medium text-black text-left tracking-[0.05em] mr-25">
              <span className="text-[36px] leading-[55px]">Rooted in the belief</span> <br />
              <span className="text-[32px] leading-[55px]">in equal opportunities</span> <br />
              <span className="text-[38px] leading-[55px]">
                <span className="font-bold text-[#2E7D32]">IMMFI</span> commits to:
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight">
            <ul className="text-left leading-[40px] text-[20px]">
              <li>
                <span className="text-[#0C9569] font-medium">Strengthen</span> and broaden partnership among disability stakeholders.
              </li>
              <li>
                <span className="text-[#0C9569] font-medium pl-4">Advocate</span> positive attitude towards PWDs.
              </li>
              <li>
                <span className="text-[#0C9569] font-medium pl-8">Serve</span> as a resource and training center on disability.
              </li>
              <li>
                <span className="text-[#0C9569] font-medium pl-4">Support</span> existing disabled persons organizations.
              </li>
              <li>
                <span className="text-[#0C9569] font-medium">Empower</span> families of children with disability to form self-help groups.
              </li>
            </ul>
          </AnimatedSection>
        </section>

        <section className="flex justify-center">
          <AnimatedSection variant="fadeUp">
            <div className="w-[1100px]">
              <h1 className="text-[40px] text-left font-bold montserrat text-[#2E7D32]">
                Programs & Services
              </h1>
              <Carousel />
            </div>
          </AnimatedSection>
        </section>
      </section>

      {/* About Us Section */}
      <section className="w-full h-auto bg-[url('/images/homepage-background2.png')] bg-cover bg-center bg-no-repeat flex flex-row gap-40 items-center justify-center font-black pt-40 px-10 pb-60 relative">
        <section className="relative -mt-40">
          <AnimatedSection variant="fadeLeft">
            <img
              className="w-[435px] h-[495px] object-cover rounded-lg shadow-md z-0"
              src="/images/about-us2-hm.jpg"
              alt="About Us"
            />
          </AnimatedSection>
          <AnimatedSection variant="fadeRight">
            <img
              className="w-[337px] h-[350px] object-cover rounded-lg absolute bottom-[-200px] right-[-50px] z-10"
              src="/images/about-us-hm.jpg"
              alt="About Us"
            />
          </AnimatedSection>
        </section>

        <AnimatedSection variant="fadeUp">
          <section>
            <h1 className="mb-6 text-[40px] montserrat text-[#0C9569]">About Us</h1>
            <h1 className="mb-12 text-[37px] font-medium">
              We’re non-profit advocating <br />
              for equal opportunities for <br />
              the underprivileged and <br />
              NGO Organization.
            </h1>

            <ul className="space-y-7 mb-13">
              <li className="flex items-center gap-3 lato font-medium text-[19px]">
                <img src="/images/check.png" className="w-auto h-[28px]" />
                <p>Founded in 1991 by the family of Inocencio Magtoto</p>
              </li>
              <li className="flex items-center gap-3 lato font-medium text-[19px]">
                <img src="/images/check.png" className="w-auto h-[28px]" />
                <p>Focus: Supporting children with disabilities in Pampanga</p>
              </li>
              <li className="flex items-center gap-3 lato font-medium text-[19px]">
                <img src="/images/check.png" className="w-auto h-[28px]" />
                <p>SEC-registered and licensed by DSWD since 1997</p>
              </li>
              <li className="flex items-center gap-3 lato font-medium text-[19px]">
                <img src="/images/check.png" className="w-auto h-[28px]" />
                <p>Accredited nonprofit partnered with local and national organizations</p>
              </li>
            </ul>

            <p className="lato text-[14] leading-[33px] font-light italic">
              Inocencio Magtoto Memorial Foundation, Inc. (IMMFI) is a non-profit <br />
              organization based in Pampanga that advocates for children with disabilities. <br />
              Founded in 1991, IMMFI carries forward the vision of equal rights and <br />
              opportunities for the poor and underprivileged.
            </p>
          </section>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
