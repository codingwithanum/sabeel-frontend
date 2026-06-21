import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  BookOpen,
} from "lucide-react";

import type { Course } from "../../../types/course";

import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../../../api/courseApi";

import CourseForm from "./CourseForm";

type CourseFormData = Omit<Course, "_id">;

const CoursesList = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedCourse, setSelectedCourse] =
    useState<Course | null>(null);

  // ================= FETCH =================

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const data = await getCourses();

      setCourses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await getCourses();
      setCourses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  loadCourses();
}, []);

  // ================= ADD =================

  const handleAdd = () => {
    setSelectedCourse(null);
    setModalOpen(true);
  };

  // ================= EDIT =================

  const handleEdit = (course: Course) => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  // ================= SAVE =================

  const handleSubmit = async (
    data: CourseFormData
  ) => {
    try {
      if (selectedCourse) {
        await updateCourse(
          selectedCourse._id,
          data
        );
      } else {
        await createCourse(data);
      }

      await fetchCourses();
    } catch (error) {
      console.error(error);
    }
  };

  // ================= DELETE =================

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      await deleteCourse(id);

      setCourses((prev) =>
        prev.filter(
          (course) => course._id !== id
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  // ================= FILTER =================

  const filteredCourses = courses.filter(
    (course) =>
      course.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (course.level
        ?.toLowerCase()
        .includes(search.toLowerCase()) ?? false)
  );

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Courses
          </h1>

          <p className="text-gray-500">
            Manage all available courses
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="bg-[#F4A340] hover:opacity-90 px-4 py-3 rounded-xl font-semibold flex items-center gap-2"
        >
          <Plus size={18} />
          Add Course
        </button>

      </div>

      {/* SEARCH */}

      <div className="bg-white border rounded-xl p-4">

        <div className="relative max-w-md">

          <Search
            size={18}
            className="absolute left-3 top-3.5 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A340]"
          />

        </div>

      </div>

      {/* TABLE */}

      <div className="bg-white border rounded-2xl overflow-hidden">

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading courses...
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-12 text-center">

            <BookOpen
              size={50}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-4 font-semibold text-gray-700">
              No Courses Found
            </h3>

            <p className="text-gray-500 text-sm">
              Add your first course to get
              started.
            </p>

          </div>
        ) : (
          <>
            {/* Desktop Table */}

            <div className="hidden lg:block overflow-x-auto">

              <table className="w-full">

                <thead className="bg-green-950 text-white">

                  <tr>
                    <th className="text-left px-6 py-4">
                      Course
                    </th>

                    <th className="text-left">
                      Level
                    </th>

                    <th className="text-left">
                      Duration
                    </th>

                    <th className="text-left">
                      Students
                    </th>

                    <th className="text-left">
                      Actions
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {filteredCourses.map(
                    (course) => (
                      <tr
                        key={course._id}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-4">

                            <img
                              src={course.image}
                              alt={course.title}
                              className="w-14 h-14 rounded-lg object-cover border"
                            />

                            <div>

                              <h3 className="font-semibold">
                                {course.title}
                              </h3>

                              <p className="text-xs text-gray-500 line-clamp-1">
                                {
                                  course.description
                                }
                              </p>

                            </div>

                          </div>

                        </td>

                        <td>
                          {course.level}
                        </td>

                        <td>
                          {course.duration}
                        </td>

                        <td>
                          {course.students}
                        </td>

                        <td>

                          <div className="flex gap-2">

                            <button
                              onClick={() =>
                                handleEdit(
                                  course
                                )
                              }
                              className="p-2 rounded-lg bg-blue-50 text-blue-600"
                            >
                              <Pencil
                                size={18}
                              />
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(
                                  course._id
                                )
                              }
                              className="p-2 rounded-lg bg-red-50 text-red-600"
                            >
                              <Trash2
                                size={18}
                              />
                            </button>

                          </div>

                        </td>
                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

            {/* Mobile Cards */}

            <div className="lg:hidden p-4 space-y-4">

              {filteredCourses.map(
                (course) => (
                  <div
                    key={course._id}
                    className="border rounded-xl p-4"
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-40 object-cover rounded-lg"
                    />

                    <h3 className="font-semibold mt-3">
                      {course.title}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {course.level}
                    </p>

                    <div className="flex justify-between mt-4">

                      <button
                        onClick={() =>
                          handleEdit(course)
                        }
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            course._id
                          )
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>
                  </div>
                )
              )}

            </div>
          </>
        )}
      </div>

      {/* FORM */}

      {/* <CourseForm
        open={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
        onSubmit={handleSubmit}
        initialData={selectedCourse}
      /> */}
      <CourseForm
  key={selectedCourse?._id ?? "new"}
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  onSubmit={handleSubmit}
  initialData={selectedCourse}
/>


    </div>
  );
};

export default CoursesList;