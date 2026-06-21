import { NavLink } from "react-router-dom";
import { LayoutDashboard, BookOpen, Users, X, GraduationCap, FolderOpen } from "lucide-react";

const Sidebar = ({ onClose }: { onClose?: () => void }) => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium ${
      isActive
        ? "bg-[#F4A340] text-black"
        : "text-gray-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <aside className="w-64 h-full md:h-screen bg-green-950 text-white border-r border-white/10 flex flex-col">

      {/* HEADER */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            <span className="text-[#F4A340]">S</span>abeel
          </h1>
          <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
        </div>

        {/* close button (mobile only) */}
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden text-white"
          >
            <X />
          </button>
        )}
      </div>

      {/* NAV */}
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/admin" end className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/users" className={linkClass}>
          <GraduationCap size={18} />
          Users
       </NavLink>

        <NavLink to="/admin/courses" className={linkClass}>
          <BookOpen size={18} />
          Courses
        </NavLink>

        <NavLink to="/admin/teachers" className={linkClass}>
          <Users size={18} />
          Teachers
        </NavLink>

        <NavLink to="/admin/categories" className={linkClass}>
          <FolderOpen size={18} />
          Categories
        </NavLink>
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-white/10 text-xs text-gray-400">
        © {new Date().getFullYear()} Sabeel LMS
      </div>
    </aside>
  );
};

export default Sidebar;