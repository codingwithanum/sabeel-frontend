import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Course } from "../types/course";
import { getCourseById } from "../api/courseApi";

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      if (!id) return;

      try {
        const data = await getCourseById(id);
        setCourse(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Course not found"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="text-white text-center mt-10">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center mt-10">
        {error}
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-red-500 text-center mt-10">
        Course not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-green-950 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl p-6">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-96 object-contain"
        />

        <h1 className="text-3xl font-bold mt-5">
          {course.title}
        </h1>

        <p className="mt-3 text-gray-600">
          {course.description}
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div>
            <strong>Duration:</strong> {course.duration}
          </div>

          <div>
            <strong>Students:</strong> {course.students}
          </div>

          <div>
            <strong>Level:</strong> {course.level}
          </div>

          <div>
            <strong>Language:</strong> {course.language}
          </div>
        </div>

        <p className="mt-6">
          {course.details}
        </p>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-3">
            What You Will Learn
          </h2>

          <ul className="list-disc ml-6">
            {course.learn?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <Link to="/all-courses">
          <button className="mt-8 bg-green-900 text-white px-6 py-3 rounded-lg">
            Back to Courses
          </button>
        </Link>
      </div>
    </main>
  );
};

export default CourseDetail;