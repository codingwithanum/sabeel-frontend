import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../Components/CourseCard";
import type { Course } from "../types/course";
import { getCourses } from "../api/courseApi";

const AllCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <section className="py-10 px-6 min-h-screen bg-linear-to-b from-green-950 via-green-900 to-green-950">
      <h1 className="text-4xl text-white text-center mb-10">
        All Courses
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard
            key={course._id}
            course={course}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        <Link to="/">
          <button className="text-white underline">
            Back Home
          </button>
        </Link>
      </div>
    </section>
  );
};

export default AllCourses;