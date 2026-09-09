import React from "react";
import styles from "./Gallery.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // Core Swiper styles (required)
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import { useEffect } from "react";
import { GalleryData } from "./GalleryData";

const Gallery = () => {
  useEffect(() => {
    document.title = "NITSMUN | GALLERY";
  }, []);

  return (
    <div className={styles.gallery}>
      <h1 className={styles.gallery_head}>Photo Gallery</h1>

      <div className={styles.photo_container}>
        <Swiper
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          modules={[Pagination, Navigation]}
          breakpoints={{
            560: { slidesPerView: 2 },
            900: { slidesPerView: 3 },
          }}
        >
          {GalleryData.map((item, index) => (
            <SwiperSlide key={item.imgName}>
              <div className={styles.imagebox_container}>
                <img
                  src={item.imgName}
                  alt={`NITSMUN gallery photo ${index + 1}`}
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Gallery;
