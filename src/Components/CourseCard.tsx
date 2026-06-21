import { Link } from "react-router-dom";
import { useState } from "react";
import type { Course } from "../types/course";
import { enrollInCourse } from "../api/enrollmentApi";

type Props = {
  course: Course;
};

const CourseCard = ({ course }: Props) => {
  const [loading, setLoading] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = async () => {
  try {
    setLoading(true);
    await enrollInCourse(course._id);

    setEnrolled(true);

    // 🔥 refresh dashboard data
    window.location.reload();
  } catch (err) {
    alert(err instanceof Error ? err.message : "Enrollment failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-[#F4A340]/30 transition-all duration-500 hover:-translate-y-3 bg-white">

      {/* IMAGE */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-contain hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

        <div
          className="absolute bottom-0 left-0 w-full h-14 bg-[#F4A340]/90"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 60%)",
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col">

        <h3 className="text-xl font-bold text-green-900 mb-2">
          {course.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4">
          {course.description}
        </p>

        {/* META */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <span className="bg-green-100 text-green-900 px-3 py-1 rounded-full text-xs">
            {course.duration}
          </span>

          <span className="bg-green-100 text-green-900 px-3 py-1 rounded-full text-xs">
            {course.students}
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3">

          <Link to={`/course/${course._id}`} className="flex-1">
            <button className="w-full py-3 rounded-2xl border border-green-900 text-green-900 font-semibold hover:bg-green-900 hover:text-white transition">
              View Details
            </button>
          </Link>

          {/* ENROLL BUTTON */}
          <button
            onClick={handleEnroll}
            disabled={loading || enrolled}
            className={`flex-1 py-3 rounded-2xl font-semibold transition ${
              enrolled
                ? "bg-green-700 text-white cursor-default"
                : "bg-[#F4A340] text-white hover:bg-green-900"
            }`}
          >
            {loading
              ? "Enrolling..."
              : enrolled
              ? "Enrolled"
              : "Enroll"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default CourseCard;