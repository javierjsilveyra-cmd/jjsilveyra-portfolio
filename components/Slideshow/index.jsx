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
          keyboard={{
            enabled: true,
          }}
          centeredSlides
          loop
        >
          {props.slides.map((slide, index) => (
            <SwiperSlide className={styles.swiperSlide} key={slide.title + "_slide"}>
              <img
                className={styles.swiperImage}
                src={getOptimizedImageUrl(slide.image.url)}
                alt={slide.title}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                onClick={() => handleImageClick(slide)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={styles.mobileSlideshow}>
        {props.slides.map((slide, index) => (
          <img
            key={slide.title + "_slide_img"}
            className={styles.swiperImage}
            src={getOptimizedImageUrl(slide.image.url, 900)}
            alt={slide.title}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            onClick={() => handleImageClick(slide)}
          />
        ))}
      </div>
    </>
  );
}
