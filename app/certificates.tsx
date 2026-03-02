"use client";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

interface Certificate {
  title: string;
  image: string;
}

const certificates: Certificate[] = [
  {
    title: "DSA + Full Stack development from Bosscoder Academy",
    image: "/certificates/bosscoder.png",
  },
  {
    title: "Java basics HackerRank",
    image: "/certificates/hackerrank_java.png",
  },
  {
    title: "Python basics Certificate from Finessfleet foundation",
    image: "/certificates/python.png",
  },
  {
    title: "SQL Certificate from HackerRank",
    image: "/certificates/sql.png",
  },
  {
    title: "HTML/CSS from CodeChef",
    image: "/certificates/html_css.png",
  },
    {
    title: "Generative AI from Analytics Vidhya",
    image: "/certificates/generative_ai.png",
  },
    {
    title: "Java problem solving from CodeChef",
    image: "/certificates/java_problem_solving.png",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[#0a0a0a] pt-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}

        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
            Certificates
          </span>
        </div>

        <h2 className="text-4xl font-bold text-white mb-16">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Certifications & Training
          </span>
        </h2>


        {/* Swiper */}

        <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 2,
          slideShadows: true,
        }}

        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}

          className="py-10"
        >

          {certificates.map((cert, index) => (

            <SwiperSlide key={index}>

              <div
                className="
                bg-white/5
                border border-white/10
                rounded-2xl
                overflow-hidden
                transition-all duration-300
                hover:border-indigo-500/50
                hover:shadow-[0_0_25px_rgba(99,102,241,0.25)]
                "
              >

                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-4 text-center">

                  <h3 className="text-white font-semibold">
                    {cert.title}
                  </h3>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>
    </section>
  );
}