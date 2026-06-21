import { useEffect, useState } from "react";
import { getTeachers } from "../api/teacherApi";
import type { Teacher } from "../types/teacher";
import TeacherCard from "../Components/TeacherCard";

const AllTeachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

  useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await getTeachers();
      setTeachers(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load teachers.");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-950 text-white">
      Loading teachers...
    </div>
  );
}

if (error) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-950 text-red-400">
      {error}
    </div>
  );
}

if (teachers.length === 0) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-950 text-white">
      No teachers found.
    </div>
  );
}

  return (
    <section className="min-h-screen py-20 px-4 bg-green-950">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-white text-center mb-10">
          All Teachers
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher._id} teacher={teacher} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AllTeachers;