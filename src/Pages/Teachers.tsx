
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Autoplay,
  Keyboard,
  EffectCoverflow,
} from "swiper/modules";

import TeacherCard from "../Components/TeacherCard";
import type { Teacher } from "../types/teacher";
// import { getTeachers } from "../services/teacherService";
import { getTeachers } from "../api/teacherApi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import { Link } from "react-router-dom";

const Teachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await getTeachers();

console.log("Teachers received:", data);
console.log("Is array:", Array.isArray(data));
console.log("Length:", data.length);

setTeachers(data);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

 if (!loading && teachers.length === 0) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-950 text-white text-xl">
      No teachers found.
    </div>
  );
}

  return (
    <section className="py-20 px-4 bg-linear-to-b from-green-950 via-green-900 to-green-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Our <span className="text-[#F4A340]">Scholars</span>
          </h2>

          <div className="w-24 h-0.75 bg-[#F4A340] mx-auto mt-4 rounded-full" />

          <p className="mt-6 text-gray-300 leading-7">
            Learn from highly qualified Islamic scholars who guide students
            with authentic Quran, Hadith, and Islamic knowledge.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Autoplay, Keyboard, EffectCoverflow]}
          slidesPerView={3}
          spaceBetween={30}
          centeredSlides
          loop
          navigation
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          effect="coverflow"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 180,
            modifier: 1,
            slideShadows: false,
            scale: 0.92,
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {teachers.map((teacher) => (
            <SwiperSlide key={teacher._id}>
              <TeacherCard teacher={teacher} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="text-center mt-10">
  <Link
    to="/all-teachers"
    className="inline-block bg-[#F4A340] text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
  >
    View All Teachers
  </Link>
</div>
      </div>
    </section>
  );
};

export default Teachers;