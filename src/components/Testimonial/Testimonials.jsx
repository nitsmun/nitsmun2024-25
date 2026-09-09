import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination } from "swiper/modules";

import styles from "./Testimonials.module.scss";
import testimonialsData from "./Testimonials.json";
import useScrollReveal from "../../hooks/useScrollReveal";

const Testimonials = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`${styles.main_container} ${revealed ? styles.revealed : ""}`}
    >
      <h2 className={styles.head}>People Say About Us</h2>
      <span className={styles.rule} aria-hidden="true"></span>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={32}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        className={styles.swiperCont}
      >
        {testimonialsData.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <figure className={styles.testimonial}>
              <span className={styles.quoteMark} aria-hidden="true">
                &ldquo;
              </span>

              <blockquote className={styles.textarea1}>
                <p>{testimonial.text}</p>
              </blockquote>

              <figcaption className={styles.upperbox}>
                <img
                  src={testimonial.photo}
                  alt={testimonial.person}
                  className={styles.photo}
                  loading="lazy"
                />
                <span className={styles.personCont}>{testimonial.person}</span>
                {testimonial.designation && (
                  <span className={styles.designation}>
                    {testimonial.designation}
                  </span>
                )}
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
