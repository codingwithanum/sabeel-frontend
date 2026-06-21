// import { useEffect, useState } from "react";
// import { Pencil, Trash2, Search, User } from "lucide-react";

// import type { Teacher } from "../../../types/teacher";
// import { getTeachers, deleteTeacher } from "../../../api/teacherApi";

// import TeacherForm from "./TeacherForm";

// const TeachersList = () => {
//   const [teachers, setTeachers] = useState<Teacher[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState<string>("");

//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

//   const getImageUrl = (img?: string) => {
//     if (!img) return "/placeholder.png";
//     if (img.startsWith("http")) return img;
//     return `http://localhost:5000/${img}`;
//   };

//   const loadTeachers = async () => {
//     try {
//       setLoading(true);
//       const res = await getTeachers();
//       setTeachers(res);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const fetchTeachers = async () => {
//       await loadTeachers();
//     };
//     fetchTeachers();
//   }, []);

//   // Add new teacher
//   const handleAdd = () => {
//     setSelectedTeacher(null);
//     setModalOpen(true);
//   };

//   // Edit existing teacher
//   const handleEdit = (teacher: Teacher) => {
//     setSelectedTeacher(teacher);
//     setModalOpen(true);
//   };

//   // Delete teacher
//   const handleDelete = async (id: string) => {
//     if (!window.confirm("Delete this teacher?")) return;
//     try {
//       await deleteTeacher(id);
//       setTeachers((prev) => prev.filter((t) => t._id !== id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Filter teachers based on search
//   const filteredTeachers = teachers.filter(
//     (t) =>
//       t.name.toLowerCase().includes(search.toLowerCase()) ||
//       t.specialization.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Teachers</h1>
//           <p className="text-gray-500">Manage all teachers</p>
//         </div>
//         <button
//           onClick={handleAdd}
//           className="bg-[#F4A340] hover:opacity-90 px-4 py-3 rounded-xl font-semibold"
//         >
//           + Add Teacher
//         </button>
//       </div>

//       {/* SEARCH */}
//       <div className="bg-white border rounded-xl p-4">
//         <div className="relative max-w-md">
//           <Search size={18} className="absolute left-3 top-3.5 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search teachers..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full pl-10 pr-4 py-3 border rounded-lg"
//           />
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white border rounded-2xl overflow-hidden">
//         {loading ? (
//           <div className="p-10 text-center text-gray-500">
//             Loading teachers...
//           </div>
//         ) : filteredTeachers.length === 0 ? (
//           <div className="p-12 text-center">
//             <User size={50} className="mx-auto text-gray-300" />
//             <h3 className="mt-4 font-semibold">No Teachers Found</h3>
//           </div>
//         ) : (
//           <>
//             {/* Desktop Table */}
//             <div className="hidden lg:block">
//               <table className="w-full">
//                 <thead className="bg-green-950 text-white">
//                   <tr>
//                     <th className="text-left px-6 py-4">Teacher</th>
//                     <th>Specialization</th>
//                     <th>Experience</th>
//                     <th>Students</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredTeachers.map((teacher) => (
//                     <tr key={teacher._id} className="border-b">
//                       <td className="px-6 py-4 flex items-center gap-3">
//                         <img
//                           src={getImageUrl(teacher.image)}
//                           className="w-12 h-12 rounded-lg object-cover"
//                         />
//                         {teacher.name}
//                       </td>
//                       <td>{teacher.specialization}</td>
//                       <td>{teacher.experience}</td>
//                       <td>{teacher.students}</td>
//                       <td>
//                         <div className="flex gap-2">
//                           <button
//                             onClick={() => handleEdit(teacher)}
//                             className="p-2 bg-blue-50 text-blue-600 rounded"
//                           >
//                             <Pencil size={18} />
//                           </button>
//                           <button
//                             onClick={() => handleDelete(teacher._id)}
//                             className="p-2 bg-red-50 text-red-600 rounded"
//                           >
//                             <Trash2 size={18} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Mobile View */}
//             <div className="lg:hidden p-4 space-y-4">
//               {filteredTeachers.map((teacher) => (
//                 <div key={teacher._id} className="border rounded-xl p-4">
//                   <img
//                     src={getImageUrl(teacher.image)}
//                     className="w-full h-40 object-cover rounded-lg"
//                   />
//                   <h3 className="font-semibold mt-2">{teacher.name}</h3>
//                   <p className="text-sm text-gray-500">{teacher.specialization}</p>
//                   <div className="flex justify-between mt-4">
//                     <button
//                       onClick={() => handleEdit(teacher)}
//                       className="bg-blue-500 text-white px-4 py-2 rounded"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(teacher._id)}
//                       className="bg-red-500 text-white px-4 py-2 rounded"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {/* Teacher Form modal for add/edit */}
//       <TeacherForm
//         key={selectedTeacher?._id ?? "new"}
//         open={modalOpen}
//         onClose={() => setModalOpen(false)}
//         teacherId={selectedTeacher?._id ?? null}
//         onSuccess={() => {
//           loadTeachers(); // refresh list after save
//         }}
//       />
//     </div>
//   );
// };

// export default TeachersList;

import { useEffect, useState } from "react";
import { Pencil, Trash2, Search, User } from "lucide-react";

import type { Teacher } from "../../../types/teacher";
import { getTeachers, deleteTeacher } from "../../../api/teacherApi";

import TeacherForm from "./TeacherForm";

const TeachersList = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState<string>("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  const getImageUrl = (img?: string) => {
    if (!img) return "/placeholder.png";
    if (img.startsWith("http")) return img;
    return `https://sabeel-backend-g0xo.onrender.com/${img}`;
  };

  const loadTeachers = async () => {
    try {
      setLoading(true);
      const res = await getTeachers();
      setTeachers(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTeachers = async () => {
      await loadTeachers();
    };
    fetchTeachers();
  }, []);

  // Add new teacher
  const handleAdd = () => {
    setSelectedTeacher(null);
    setModalOpen(true);
  };

  // Edit existing teacher
  const handleEdit = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setModalOpen(true);
  };

  // Delete teacher
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this teacher?")) return;
    try {
      await deleteTeacher(id);
      setTeachers((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter teachers based on search
  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Teachers</h1>
          <p className="text-gray-500">Manage all teachers</p>
        </div>
        <button
          onClick={handleAdd}
          className="bg-[#F4A340] hover:opacity-90 px-4 py-3 rounded-xl font-semibold"
        >
          + Add Teacher
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white border rounded-xl p-4">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search teachers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-lg"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading teachers...
          </div>
        ) : filteredTeachers.length === 0 ? (
          <div className="p-12 text-center">
            <User size={50} className="mx-auto text-gray-300" />
            <h3 className="mt-4 font-semibold">No Teachers Found</h3>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block">
              <table className="w-full">
                <thead className="bg-green-950 text-white">
                  <tr>
                    <th className="text-left px-6 py-4">Teacher</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Students</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTeachers.map((teacher) => (
                    <tr key={teacher._id} className="border-b">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={getImageUrl(teacher.image)}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        {teacher.name}
                      </td>
                      <td>{teacher.specialization}</td>
                      <td>{teacher.experience}</td>
                      <td>{teacher.students}</td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(teacher)}
                            className="p-2 bg-blue-50 text-blue-600 rounded"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(teacher._id)}
                            className="p-2 bg-red-50 text-red-600 rounded"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="lg:hidden p-4 space-y-4">
              {filteredTeachers.map((teacher) => (
                <div key={teacher._id} className="border rounded-xl p-4">
                  <img
                    src={getImageUrl(teacher.image)}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <h3 className="font-semibold mt-2">{teacher.name}</h3>
                  <p className="text-sm text-gray-500">{teacher.specialization}</p>
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => handleEdit(teacher)}
                      className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(teacher._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Teacher Form modal for add/edit */}
      <TeacherForm
        key={selectedTeacher?._id ?? "new"}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        teacherId={selectedTeacher?._id ?? null}
        onSuccess={() => {
          loadTeachers(); // refresh list after save
        }}
      />
    </div>
  );
};

export default TeachersList;