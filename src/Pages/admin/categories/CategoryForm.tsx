import { useState } from "react";
import type { Category } from "../../../types/category";

type CategoryFormData = Omit<
  Category,
  "_id"
>;

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (
    data: CategoryFormData
  ) => Promise<void>;
  initialData?: Category | null;
}

const CategoryForm = ({
  open,
  onClose,
  onSubmit,
  initialData,
}: Props) => {
  const [formData, setFormData] =
    useState<CategoryFormData>({
      name:
        initialData?.name ?? "",
      slug:
        initialData?.slug ?? "",
    });

  const [loading, setLoading] =
    useState(false);

  if (!open) return null;

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit(formData);

      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

      <div className="bg-white rounded-2xl w-full max-w-lg">

        <div className="p-6 border-b">
          <h2 className="font-bold text-xl">
            {initialData
              ? "Edit Category"
              : "Add Category"}
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-4"
        >
          <input
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name:
                  e.target.value,
              })
            }
            placeholder="Category Name"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            value={formData.slug}
            onChange={(e) =>
              setFormData({
                ...formData,
                slug:
                  e.target.value,
              })
            }
            placeholder="Slug"
            className="w-full border p-3 rounded-lg"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#F4A340] px-4 py-2 rounded-lg"
            >
              {loading
                ? "Saving..."
                : "Save"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default CategoryForm;