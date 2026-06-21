import { useEffect, useState } from "react";
import type { Teacher } from "../../../types/teacher";

import {
  createTeacher,
  updateTeacher,
  getTeacherById,
} from "../../../api/teacherApi";

/* =======================
   FORM TYPE (FIXED)
======================= */
type TeacherFormData = {
  name: string;
  specialization: string;
  experience: string;
  students: string;
  image: string;
  description: string;
  about: string;
};

/* =======================
   INITIAL STATE
======================= */
const createInitialForm = (): TeacherFormData => ({
  name: "",
  specialization: "",
  experience: "",
  students: "",
  image: "",
  description: "",
  about: "",
});

/* =======================
   PROPS
======================= */
interface TeacherFormProps {
  open: boolean;
  onClose: () => void;
  teacherId?: string | null;
  onSuccess?: () => void;
}

/* =======================
   COMPONENT
======================= */
const TeacherForm = ({
  open,
  onClose,
  teacherId,
  onSuccess,
}: TeacherFormProps) => {
  const [form, setForm] = useState<TeacherFormData>(createInitialForm());
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(teacherId);

  /* =======================
     FETCH TEACHER (EDIT MODE)
  ======================= */
  useEffect(() => {
    if (!open || !teacherId) return;

    const fetchTeacher = async () => {
      try {
        const res: Teacher = await getTeacherById(teacherId);

        setForm({
          name: res.name ?? "",
          specialization: res.specialization ?? "",
          experience: res.experience ?? "",
          students: res.students ?? "",
          image: res.image ?? "",
          description: res.description ?? "",
          about: res.about ?? "",
        });
      } catch (err) {
        console.error("Failed to load teacher:", err);
      }
    };

    fetchTeacher();
  }, [teacherId, open]);

  /* =======================
     HANDLE CHANGE
  ======================= */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =======================
     CLOSE MODAL (FIXED)
  ======================= */
  const handleClose = () => {
    setForm(createInitialForm());
    onClose();
  };

  /* =======================
     SUBMIT
  ======================= */
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    setLoading(true);
    if (isEdit && teacherId) {
      // Pass the full data including _id
      await updateTeacher(teacherId, { _id: teacherId, ...form } as Teacher);
    } else {
      // For create, do NOT send _id
      await createTeacher({ ...form } as Teacher);
    }
    handleClose();
    onSuccess?.();
  } catch (err) {
    console.error("Save failed:", err);
  } finally {
    setLoading(false);
  }
};

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white">

        {/* HEADER */}
        <div className="border-b p-6">
          <h2 className="text-xl font-bold">
            {isEdit ? "Edit Teacher" : "Add Teacher"}
          </h2>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full border p-3"
            required
          />

          <input
            name="specialization"
            value={form.specialization}
            onChange={handleChange}
            placeholder="Specialization"
            className="w-full border p-3"
          />

          <input
            name="experience"
            value={form.experience}
            onChange={handleChange}
            placeholder="Experience"
            className="w-full border p-3"
          />

          <input
            name="students"
            value={form.students}
            onChange={handleChange}
            placeholder="Students"
            className="w-full border p-3"
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full border p-3"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border p-3"
          />

          <textarea
            name="about"
            value={form.about}
            onChange={handleChange}
            placeholder="About"
            className="w-full border p-3"
          />

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="rounded border px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
            >
              {loading ? "Saving..." : isEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherForm;