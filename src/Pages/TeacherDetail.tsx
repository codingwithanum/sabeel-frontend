import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Teacher } from "../types/teacher";
import { getTeacherById } from "../api/teacherApi";
import { API_URL } from "../config/api";

const TeacherDetail = () => {
  const { id } = useParams();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      if (!id) {
  setLoading(false);
  return;
}

      try {
        const data = await getTeacherById(id);
        setTeacher(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-950 text-white">
        Loading teacher profile...
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-950 text-white">
        Teacher not found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-green-950 px-6 py-16 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <Link
          to="/teachers"
          className="text-white/80 hover:text-white transition mb-10 inline-block"
        >
          ← Back to Teachers
        </Link>

        {/* Profile Card */}
        <div className="grid md:grid-cols-2 gap-12 items-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

          {/* Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#F4A340]/20 blur-2xl rounded-3xl"></div>

            <img
             src={`${API_URL}${teacher.image}`}
              alt={teacher.name}
              className="relative w-full h-112.5 object-cover rounded-3xl shadow-xl group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {teacher.name}
            </h1>

            <p className="text-[#F4A340] text-lg font-semibold mt-2">
              {teacher.specialization}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-3 mt-6">
              <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm">
                {teacher.experience}
              </span>
              <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm">
                {teacher.students}
              </span>
            </div>

            {/* About */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-2 text-white/90">
                About
              </h2>
              <p className="text-gray-300 leading-7">
                {teacher.about}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex gap-4">
              <button className="px-6 py-3 rounded-xl bg-linear-to-r from-[#F4A340] to-yellow-500 text-black font-semibold hover:scale-105 transition">
                Enroll Now
              </button>

              <button className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition">
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeacherDetail;