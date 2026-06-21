import { useEffect, useState } from "react";
import { getMyCourses } from "../../../api/enrollmentApi";

type Enrollment = {
  _id: string;
  course: {
    title: string;
    description: string;
  };
};

const MyCourses = () => {
  const [courses, setCourses] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getMyCourses();
        setCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <div>Loading courses...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        My Courses
      </h1>

      {courses.length === 0 ? (
        <p>No enrolled courses yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((enrollment) => (
            <div
              key={enrollment._id}
              className="bg-white rounded-xl shadow p-4"
            >
              <h2 className="font-bold text-lg">
                {enrollment.course.title}
              </h2>

              <p>
                {enrollment.course.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;