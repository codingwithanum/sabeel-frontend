import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  User,
 
  X,
} from "lucide-react";

interface Props {
  onClose?: () => void;
}

const UserSidebar = ({ onClose }: Props) => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium ${
      isActive
        ? "bg-[#F4A340] text-black"
        : "text-gray-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <aside className="w-64 h-full md:h-screen bg-green-950 text-white border-r border-white/10 flex flex-col">

      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold">
            <span className="text-[#F4A340]">S</span>abeel
          </h1>

          <p className="text-xs text-gray-400 mt-1">
            Student Panel
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden"
          >
            <X />
          </button>
        )}

      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">

        <NavLink
          to="/user"
          end
          className={linkClass}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/user/courses"
          className={linkClass}
        >
          <BookOpen size={18} />
          My Courses
        </NavLink>

        {/* <NavLink
          to="/user"
          className={linkClass}
        >
          <ClipboardList size={18} />
          Enrollments
        </NavLink> */}

        <NavLink
          to="/user/profile"
          className={linkClass}
        >
          <User size={18} />
          Profile
        </NavLink>

      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 text-xs text-gray-400">
        © {new Date().getFullYear()} Sabeel LMS
      </div>

    </aside>
  );
};

export default UserSidebar;