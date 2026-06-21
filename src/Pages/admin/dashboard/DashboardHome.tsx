import { useEffect, useState } from "react";
import { getAdminStats } from "../../../api/adminApi";

interface Course {
  _id: string;
  title: string;
}

interface Teacher {
  _id: string;
  name: string;
}

interface AdminStats {
  totalCourses: number;
  totalTeachers: number;
  totalUsers: number;
  totalEnrollments: number;
  recentCourses?: Course[];
  recentTeachers?: Teacher[];
}

const DashboardHome = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();
        setStats(data as AdminStats);
      } catch (error) {
        console.error(error);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-gray-500">
        Loading dashboard data...
      </div>
    );
  }

  // ================= ERROR =================
  if (error || !stats) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-red-500">
        {error || "Something went wrong"}
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 text-sm">
          Welcome back! Here’s your LMS activity summary.
        </p>
      </div>

      {/* ================= STATS CARDS ================= */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">

        <div className="bg-white p-5 rounded-xl border hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Courses</p>
          <h2 className="text-2xl font-bold">{stats.totalCourses}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl border hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Teachers</p>
          <h2 className="text-2xl font-bold">{stats.totalTeachers}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl border hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Users</p>
          <h2 className="text-2xl font-bold">{stats.totalUsers}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl border hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Enrollments</p>
          <h2 className="text-2xl font-bold">{stats.totalEnrollments}</h2>
        </div>

      </div>

      {/* ================= RECENT DATA ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* RECENT COURSES */}
        <div className="bg-white p-5 rounded-xl border">
          <h2 className="font-semibold text-gray-700 mb-3">
            Recent Courses
          </h2>

          {stats.recentCourses?.length ? (
            <ul className="space-y-2">
              {stats.recentCourses.map((course) => (
                <li
                  key={course._id}
                  className="p-3 bg-gray-50 rounded-lg text-sm font-medium"
                >
                  {course.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">
              No recent courses available
            </p>
          )}
        </div>

        {/* RECENT TEACHERS */}
        <div className="bg-white p-5 rounded-xl border">
          <h2 className="font-semibold text-gray-700 mb-3">
            Recent Teachers
          </h2>

          {stats.recentTeachers?.length ? (
            <ul className="space-y-2">
              {stats.recentTeachers.map((teacher) => (
                <li
                  key={teacher._id}
                  className="p-3 bg-gray-50 rounded-lg text-sm font-medium"
                >
                  {teacher.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">
              No recent teachers available
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default DashboardHome;