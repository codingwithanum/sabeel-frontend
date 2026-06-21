import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import {
  getUserDashboardStats,
  updateMyProfile,
} from "../../../api/userApi";

type DashboardStats = {
  enrolledCourses: number;
  completedCourses: number;
  certificatesEarned: number;
};

const Profile = () => {
  const { user, updateUser } = useAuth();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  // ✅ SAFE FORM INIT (no useEffect needed)
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleEditToggle = () => {
    if (!editing && user) {
      setForm({
        name: user.name,
        email: user.email,
      });
    }

    setEditing((prev) => !prev);
  };

  // load stats
  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await getUserDashboardStats();
        setStats(res);
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  // save profile
  const handleSave = async () => {
    if (!user) {
      return;
    }

    try {
      setSaving(true);

      const res = await updateMyProfile(form);

      // sync global auth state
      const updatedUser = {
        ...user,
        ...res.user,
        role: res.user.role as "user" | "admin",
      };
      updateUser(updatedUser);

      setEditing(false);
    } catch (err) {
      console.error("Profile update failed:", err);
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return <div className="p-6">User not logged in</div>;
  }

  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Profile</h1>

        <button
          onClick={handleEditToggle}
          className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* PROFILE CARD */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          Account Information
        </h2>

        <div className="space-y-4">
          {/* NAME */}
          <div>
            <p className="text-sm text-gray-500">Name</p>

            {editing ? (
              <input
                className="w-full border rounded p-2"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            ) : (
              <p className="font-medium">{user.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <p className="text-sm text-gray-500">Email</p>

            {editing ? (
              <input
                className="w-full border rounded p-2"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            ) : (
              <p className="font-medium">{user.email}</p>
            )}
          </div>

          {/* ROLE */}
          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-medium capitalize">{user.role}</p>
          </div>

          {/* SAVE BUTTON */}
          {editing && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          )}
        </div>
      </div>

      {/* STATS */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          Learning Stats
        </h2>

        {stats ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Stat label="Enrolled Courses" value={stats.enrolledCourses} />
            <Stat label="Completed Courses" value={stats.completedCourses} />
            <Stat label="Certificates" value={stats.certificatesEarned} />
          </div>
        ) : (
          <p className="text-gray-500">No stats available</p>
        )}
      </div>
    </div>
  );
};

export default Profile;

/* ================= STAT CARD ================= */
const Stat = ({
  label,
  value,
}: {
  label: string;
  value: number;
}) => {
  return (
    <div className="bg-gray-50 border rounded-lg p-4 text-center">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
};