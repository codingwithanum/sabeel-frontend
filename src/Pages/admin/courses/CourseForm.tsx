import { useEffect, useState } from "react";
import type { Course, Category } from "../../../types/course";
import { apiFetch } from "../../../api/client";

type CourseFormData = Omit<Course, "_id"> & {
  category: string;
};

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CourseFormData) => Promise<void>;
  initialData?: Course | null;
}

const createFormData = (data?: Course | null): CourseFormData => {
  const category = data?.category;

  return {
    title: data?.title ?? "",
    description: data?.description ?? "",
    image: data?.image ?? "",
    duration: data?.duration ?? "",
    students: data?.students ?? 0,
    level: data?.level ?? "",
    language: data?.language ?? "",
    details: data?.details ?? "",
    learn: data?.learn ?? [""],
    category:
      typeof category === "object" ? category._id : category ?? "",
  };
};

const CourseForm = ({ open, onClose, onSubmit, initialData }: Props) => {
  const [formData, setFormData] = useState<CourseFormData>(() =>
    createFormData(initialData)
  );

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await apiFetch("/api/categories");
        // apiFetch may return an array or an object with a `data` field
        const maybeData = res as { data?: Category[] } | Category[];
        setCategories(Array.isArray(maybeData) ? maybeData : maybeData.data ?? []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "students" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit({
        ...formData,
        learn: formData.learn.filter((l) => l.trim() !== ""),
      });

      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white w-full max-w-3xl p-6 rounded">

        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Course" : "Add Course"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full border p-2"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border p-2"
            required
          />

          {/* CATEGORY */}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-2"
            required
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image"
            className="w-full border p-2"
          />

          <input
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="Duration"
            className="w-full border p-2"
          />

          <input
            name="level"
            value={formData.level}
            onChange={handleChange}
            placeholder="Level"
            className="w-full border p-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default CourseForm;