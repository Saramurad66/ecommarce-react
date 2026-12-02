
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Slider.css";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface SliderProps {
  listOfImages: string[];
}

export default function Slider({ listOfImages }: SliderProps) {
  return (
    <section className="hero-slider">
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        className="hero-swiper"
      >
        {listOfImages.map((src, index) => (
          <SwiperSlide key={`${src}-${index}`}>
            <div className="hero-slide">
              <img
                src={src}
                alt={`FreshCart banner ${index + 1}`}
                className="hero-image"
              />

              <div className="hero-overlay"></div>

              <div className="hero-content">
                <h1>
                  Fresh Products Delivered
                  <br />
                  to Your Door
                </h1>

                <p>Get 20% off your first order</p>

                <div className="hero-buttons">
                  <button className="shop-btn">
                    Shop Now
                  </button>

                  <button className="deals-btn">
                    View Deals
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Arrows */}
      <button className="hero-prev" aria-label="Previous slide">
        <FaChevronLeft />
      </button>

      <button className="hero-next" aria-label="Next slide">
        <FaChevronRight />
      </button>

      {/* Pagination */}
      <div className="hero-pagination"></div>
    </section>
  );
}
