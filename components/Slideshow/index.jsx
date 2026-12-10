// Import Swiper React components
import { Navigation, Autoplay, Pagination, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState } from "react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./index.module.css";
import PaintingModal from "../PaintingModal";

const getOptimizedImageUrl = (imageUrl, width = 1200) => {
  const url = new URL(`https:${imageUrl}`);
  url.searchParams.set("fm", "webp");
  url.searchParams.set("q", "75");
  url.searchParams.set("w", String(width));
  return url.toString();
};

function ZoomHint() {
  return (
    <span className={styles.zoomHint} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <circle cx="10.8" cy="10.8" r="6.3" />
        <path d="m15.4 15.4 5 5M10.8 7.5v6.6M7.5 10.8h6.6" />
      </svg>
    </span>
  );
}

export default function Slideshow(props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPainting, setSelectedPainting] = useState();

  const handleToggle = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleImageClick = (slide) => {
    setSelectedPainting(slide);
    setIsModalOpen(true);
  };

  return (
    <>
      <PaintingModal
        selectedPaint={selectedPainting}
        isOpen={isModalOpen}
        handleToggle={handleToggle}
      />

      <div className={styles.slideshowContainer}>
        <Swiper
          modules={[Navigation, Autoplay, Pagination, Keyboard]}
          spaceBetween={50}
          autoplay={{
            disableOnInteraction: true,
            delay: 5000,
            pauseOnMouseEnter: true,
          }}
          pagination
          slidesPerView={1}
          className={styles.swiperContainer}
          navigation
          keyboard={{ enabled: true }}
          centeredSlides
          loop
        >
          {props.slides.map((slide, index) => (
            <SwiperSlide className={styles.swiperSlide} key={slide.title + "_slide"}>
              <div className={styles.imageButton}>
                <img
                  className={styles.swiperImage}
                  src={getOptimizedImageUrl(slide.image.url)}
                  alt={slide.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  onClick={() => handleImageClick(slide)}
                />
                <ZoomHint />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={styles.mobileSlideshow}>
        {props.slides.map((slide, index) => (
          <div className={styles.imageButton} key={slide.title + "_slide_img"}>
            <img
              className={styles.swiperImage}
              src={getOptimizedImageUrl(slide.image.url, 900)}
              alt={slide.title}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              onClick={() => handleImageClick(slide)}
            />
            <ZoomHint />
          </div>
        ))}
      </div>
    </>
  );
}
