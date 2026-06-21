import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { getCourses } from "../api/courseApi";

import "swiper/css";
import "swiper/css/pagination";

import CourseModal from "../Components/CourseModal";
import type { Course } from "../types/course";
import CourseCard from "../Components/CourseCard";

const Courses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);
  const [selected] = useState<Course | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
       const data = await getCourses();

console.log("Courses received:", data);
console.log("Is array:", Array.isArray(data));
console.log("Length:", data.length);

setCourses(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-linear-to-b from-green-950 via-green-900 to-green-950">
        <div className="text-center text-white text-xl">
          Loading Courses...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-linear-to-b from-green-950 via-green-900 to-green-950">
        <div className="text-center text-red-500 text-xl">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-linear-to-b from-green-950 via-green-900 to-green-950 relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Our <span className="text-[#F4A340]">Courses</span>
          </h2>

          <div className="w-24 h-1 bg-[#F4A340] mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 text-gray-300 leading-7">
            Explore a wide range of Islamic courses designed for all age groups
            to help you learn and grow with authentic knowledge.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          loop
          centeredSlides
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: ".courses-pagination",
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="pb-10"
        >
          {courses.map((course) => (
            <SwiperSlide key={course._id}>
  <CourseCard course={course} />
</SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination */}
        <div className="courses-pagination mt-10 flex justify-center"></div>

        {/* View All */}
        <div className="text-center mt-14">
          <Link to="/all-courses">
            <button className="bg-white text-green-900 px-8 py-4 rounded-full font-semibold hover:bg-[#F4A340] hover:text-white transition-all duration-300">
              View All Courses
            </button>
          </Link>
        </div>
      </div>

      {/* Modal */}
      <CourseModal
        course={selected}
        open={open}
        onClose={() => setOpen(false)}
      />
    </section>
  );
};

export default Courses;
