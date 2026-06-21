import type { Course } from "../types/course";

type Props = {
  course: Course | null;
  open: boolean;
  onClose: () => void;
};

const CourseModal = ({ course, open, onClose }: Props) => {
  if (!open || !course) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-green-900 mb-2">
          Enroll in {course.title}
        </h2>

        <p className="text-gray-600 mb-5 text-sm">
          {course.description}
        </p>

        <input
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Name"
        />

        <input
          className="w-full border p-3 rounded-lg mb-3"
          placeholder="Email"
        />

        <input
          className="w-full border p-3 rounded-lg mb-5"
          placeholder="Phone"
        />

        <button className="w-full bg-[#F4A340] text-white py-3 rounded-xl font-semibold">
          Confirm Enrollment
        </button>
      </div>
    </div>
  );
};

export default CourseModal;