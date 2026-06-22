// import { useEffect, useState } from "react";
// import { getMyCourses } from "../../../api/enrollmentApi";

// type Enrollment = {
//   _id: string;
//   course: {
//     title: string;
//     description: string;
//   };
// };

// const MyCourses = () => {
//   const [courses, setCourses] = useState<Enrollment[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         const data = await getMyCourses();
//         setCourses(data);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCourses();
//   }, []);

//   if (loading) {
//     return <div>Loading courses...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">
//         My Courses
//       </h1>

//       {courses.length === 0 ? (
//         <p>No enrolled courses yet.</p>
//       ) : (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {courses.map((enrollment) => (
//             <div
//               key={enrollment._id}
//               className="bg-white rounded-xl shadow p-4"
//             >
//               <h2 className="font-bold text-lg">
//                 {enrollment.course.title}
//               </h2>

//               <p>
//                 {enrollment.course.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyCourses;

import { useEffect, useState } from "react";
import { getMyCourses } from "../../../api/enrollmentApi";

type Enrollment = {
  _id: string;
  progress?: number;
  status?: string;
  enrolledAt: string;

  course: {
    _id: string;
    title: string;
    description: string;
    image?: string;
    duration?: string;
    level?: string;
  };
};

const MyCourses = () => {
  const [courses, setCourses] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getMyCourses();
        setCourses(data as Enrollment[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading courses...
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        My Courses
      </h1>

      {courses.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">
          No enrolled courses yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((enrollment) => (
            <div
              key={enrollment._id}
              className="bg-white rounded-xl shadow overflow-hidden"
            >
              {enrollment.course.image && (
                <img
                  src={enrollment.course.image}
                  alt={enrollment.course.title}
                  className="h-48 w-full object-cover"
                />
              )}

              <div className="p-4">
                <h2 className="text-xl font-bold">
                  {enrollment.course.title}
                </h2>

                <p className="text-gray-600 mt-2 line-clamp-3">
                  {enrollment.course.description}
                </p>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>

                    <span>
                      {enrollment.progress ?? 0}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-700 h-3 rounded-full"
                      style={{
                        width: `${enrollment.progress ?? 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-4 text-sm text-gray-500">
                  Enrolled:
                  {" "}
                  {new Date(
                    enrollment.enrolledAt
                  ).toLocaleDateString()}
                </div>

                <button
                  className="w-full mt-4 bg-green-800 text-white py-2 rounded-lg hover:bg-green-900"
                >
                  Continue Learning
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;