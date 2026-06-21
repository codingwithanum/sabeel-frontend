import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  FolderOpen,
} from "lucide-react";

import type { Category } from "../../../types/category";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../../api/categoryApi";

import CategoryForm from "./CategoryForm";

type CategoryFormData = Omit<
  Category,
  "_id"
>;

const CategoriesList = () => {
  const [categories, setCategories] =
    useState<Category[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const data =
        await getCategories();

      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void Promise.resolve().then(fetchCategories);
  }, []);

  const handleSubmit = async (
    data: CategoryFormData
  ) => {
    try {
      if (selectedCategory) {
        await updateCategory(
          selectedCategory._id,
          data
        );
      } else {
        await createCategory(data);
      }

      await fetchCategories();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    id: string
  ) => {
    if (
      !window.confirm(
        "Delete category?"
      )
    )
      return;

    await deleteCategory(id);

    fetchCategories();
  };

  const filtered =
    categories.filter(
      (category) =>
        category.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        category.slug
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-bold">
            Categories
          </h1>

          <p className="text-gray-500">
            Manage course categories
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedCategory(
              null
            );

            setModalOpen(true);
          }}
          className="bg-[#F4A340] px-4 py-3 rounded-xl flex gap-2"
        >
          <Plus size={18} />
          Add Category
        </button>

      </div>

      {/* SEARCH */}

      <div className="bg-white p-4 rounded-xl border">

        <div className="relative max-w-md">

          <Search
            size={18}
            className="absolute left-3 top-3.5 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search categories..."
            className="w-full pl-10 py-3 border rounded-lg"
          />

        </div>

      </div>

      {/* TABLE */}

      <div className="bg-white border rounded-xl overflow-hidden">

        {loading ? (
          <div className="p-8 text-center">
            Loading...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">

            <FolderOpen
              size={50}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-4 font-semibold">
              No Categories Found
            </h3>

          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-green-950 text-white">

              <tr>
                <th className="text-left px-6 py-4">
                  Name
                </th>

                <th className="text-left">
                  Slug
                </th>

                <th className="text-left">
                  Actions
                </th>
              </tr>

            </thead>

            <tbody>

              {filtered.map(
                (category) => (
                  <tr
                    key={
                      category._id
                    }
                    className="border-b"
                  >
                    <td className="px-6 py-4">
                      {category.name}
                    </td>

                    <td>
                      {
                        category.slug
                      }
                    </td>

                    <td>

                      <div className="flex gap-2">

                        <button
                          onClick={() => {
                            setSelectedCategory(
                              category
                            );

                            setModalOpen(
                              true
                            );
                          }}
                          className="p-2 bg-blue-50 rounded-lg"
                        >
                          <Pencil
                            size={
                              18
                            }
                          />
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              category._id
                            )
                          }
                          className="p-2 bg-red-50 rounded-lg"
                        >
                          <Trash2
                            size={
                              18
                            }
                          />
                        </button>

                      </div>

                    </td>
                  </tr>
                )
              )}

            </tbody>

          </table>
        )}

      </div>

      <CategoryForm
        key={
          selectedCategory?._id ??
          "new"
        }
        open={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
        onSubmit={handleSubmit}
        initialData={
          selectedCategory
        }
      />

    </div>
  );
};

export default CategoriesList;