"use client";
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const galleryImages = [
  "/images/gallery-images/img1.png",
  "/images/gallery-images/img2.png",
  "/images/gallery-images/img3.png",
  "/images/gallery-images/img4.png",
  "/images/gallery-images/img5.png",
  "/images/gallery-images/img6.png",
  "/images/gallery-images/img7.png",
  "/images/gallery-images/img8.png",
  "/images/gallery-images/img9.png",
  "/images/gallery-images/img10.png",
  "/images/gallery-images/img11.png",
  "/images/gallery-images/img12.png",
  "/images/gallery-images/img13.png",
  "/images/gallery-images/img14.png",
  "/images/gallery-images/img15.png",
  "/images/gallery-images/img16.png",
  "/images/gallery-images/img17.png",
  "/images/gallery-images/img18.png",
  "/images/gallery-images/img19.png",
  "/images/gallery-images/img20.png",
  "/images/gallery-images/img21.png",
  "/images/gallery-images/img22.png",
  "/images/gallery-images/img23.png",
  "/images/gallery-images/img24.png",
  "/images/gallery-images/img25.png",
  "/images/gallery-images/img26.png",
  "/images/gallery-images/img27.png",
];

export default function GalleryCarousel() {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 3,
    rows: 3,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "ease",
    pauseOnHover: true,
    arrows: false,
    accessibility: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2, rows: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1, rows: 1 } },
    ],
  };

  return (
    <div
      className="w-full h-auto flex justify-center py-8 sm:py-10 px-4 sm:px-6"
      style={{ cursor: "grab" }}
      onMouseDown={(e) => (e.currentTarget.style.cursor = "grabbing")}
      onMouseUp={(e) => (e.currentTarget.style.cursor = "grab")}
      onMouseLeave={(e) => (e.currentTarget.style.cursor = "grab")}
    >
      {/* Bigger container */}
      <div className="w-full max-w-[1200px] mx-auto">
        <Slider ref={sliderRef} {...settings}>
          {galleryImages.map((src, i) => (
            <div key={i} className="flex justify-center items-center p-1">
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className="w-full h-[180px] sm:h-[220px] md:h-[280px] lg:h-[350px] object-cover rounded-xl shadow-sm"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
