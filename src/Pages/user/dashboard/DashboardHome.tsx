import { useEffect, useState } from "react";
import { getUserDashboardStats } from "../../../api/userApi";

interface DashboardData {
  name: string;
  email: string;
  enrolledCourses: number;
  completedCourses: number;
  certificatesEarned: number;
}

const DashboardHome = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
   const fetchData = async () => {
  try {
    console.log("Fetching dashboard...");

    const res = await getUserDashboardStats();

    console.log("Dashboard response:", res);

    setData(res);
  } catch (err) {
    console.error("Dashboard error:", err);
  }
};

    fetchData();
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome, {data.name}
        </h1>
        <p className="text-gray-500">{data.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border">
          <p className="text-gray-500 text-sm">Enrolled Courses</p>
          <h2 className="text-2xl font-bold">{data.enrolledCourses}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-gray-500 text-sm">Completed Courses</p>
          <h2 className="text-2xl font-bold">{data.completedCourses}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-gray-500 text-sm">Certificates</p>
          <h2 className="text-2xl font-bold">{data.certificatesEarned}</h2>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;