import GalleryCarousel from "../components/GalleryCarousel";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";

export default function Gallery() {
  return (
    <div>
      <div className="w-full flex flex-col items-center bg-[#F4F6F3] py-30">
        <AnimatedSection variant="fadeDown">
          <h1 className="text-[40px] text-left font-bold montserrat text-[#2E7D32] pb-5">
            Discover Inspiration: IMMFI&apos;s Gallery
          </h1>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp">
          <p className="lato text-[16px] sm:text-[20px] font-normal pb-4">
            Moments of impact, stories of hope.
          </p>
        </AnimatedSection>

        <AnimatedSection variant="zoomIn">
          <div className="w-full max-w-[1200px]">
            <GalleryCarousel />
          </div>
        </AnimatedSection>
      </div>

      <Footer />
    </div>
  );
}
