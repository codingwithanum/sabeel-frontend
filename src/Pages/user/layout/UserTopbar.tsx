import { useState, useRef, useEffect } from "react";
import {
  Bell,
  User,
  LogOut,
  Settings,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

interface Props {
  onMenuClick?: () => void;
}

const UserTopbar = ({ onMenuClick }: Props) => {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="h-16 bg-green-950 border-b border-white/10 flex items-center justify-between px-4 md:px-6 text-white">

      {/* Left */}
      <div className="flex items-center gap-3">

        <button
          onClick={onMenuClick}
          className="md:hidden"
        >
          <Menu />
        </button>

        <h2 className="text-sm md:text-lg font-semibold">
          Student Dashboard
        </h2>

      </div>

      {/* Right */}
      <div className="flex items-center gap-4 md:gap-6">

        <Bell className="text-gray-300 cursor-pointer hover:text-white" />

        <div
          className="relative"
          ref={dropdownRef}
        >
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-white/10 px-2 md:px-3 py-2 rounded-lg"
          >
            <User size={18} />

            <span className="hidden sm:block text-sm">
              {user?.name || "Student"}
            </span>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-green-900 border border-white/10 rounded-xl shadow-xl z-50">

              <div className="px-4 py-3 border-b border-white/10">
                <p className="text-sm font-semibold">
                  {user?.name || "Student"}
                </p>

                <p className="text-xs text-gray-400">
                  {user?.email}
                </p>
              </div>

              <button
                className="flex items-center gap-2 w-full px-4 py-3 text-sm hover:bg-white/10"
                onClick={() => navigate("/user/profile")}
              >
                <User size={16} />
                Profile
              </button>

              <button className="flex items-center gap-2 w-full px-4 py-3 text-sm hover:bg-white/10">
                <Settings size={16} />
                Settings
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default UserTopbar;