import { Link } from "react-router-dom";
import type { Teacher } from "../types/teacher";
import { API_URL } from "../config/api";

type TeacherProps = {
  teacher: Teacher;
};

const TeacherCard = ({ teacher }: TeacherProps) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl hover:shadow-[#F4A340]/30 transition-all duration-500 hover:-translate-y-2 h-140 flex flex-col">
      {/* Image */}
      <div className="relative w-full aspect-3/4 overflow-hidden bg-white">
        <img
          src={`${API_URL}${teacher.image}`}
          alt={teacher.name}
          className="w-full h-full object-contain object-center group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

        <div
          className="absolute bottom-0 left-0 w-full h-16 bg-[#F4A340]/80 backdrop-blur-md"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 60%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 text-white">
        <h3 className="text-xl font-bold mb-1">{teacher.name}</h3>

        <p className="text-[#F4A340] font-semibold mb-3">
          {teacher.specialization}
        </p>

        <p className="text-gray-300 text-sm leading-6 mb-5">
          {teacher.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs">
            {teacher.experience}
          </span>

          <span className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs">
            {teacher.students}
          </span>
        </div>

        <Link
          to={`/teacher/${teacher._id}`}
          className="mt-auto w-full py-3 rounded-2xl bg-linear-to-r from-[#F4A340] to-yellow-500 text-black font-semibold hover:scale-105 transition-transform duration-300 shadow-lg text-center"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default TeacherCard;