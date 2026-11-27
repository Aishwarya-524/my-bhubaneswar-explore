
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Utensils,
  Star,
  Loader2,
} from "lucide-react";

import {
  getFood,
  createFood,
  updateFood,
  deleteFood,
  type Food,
} from "@/lib/foodApi";

const categories = [
  { value: "odia", label: "Odia Food" },
  { value: "street-food", label: "Street Food" },
  { value: "restaurant", label: "Restaurant" },
  { value: "sweets", label: "Sweets" },
  { value: "snacks", label: "Snacks" },
] as const;

const emptyForm = {
  name: "",
  slug: "",
  category: "odia" as Food["category"],
  description: "",
  shortDescription: "",
  location: "",
  image: "",
  highlights: "",
  featured: false,
};

type FoodForm = typeof emptyForm;

export default function FoodManagementClient() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FoodForm>(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadFoods = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getFood();
      setFoods(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load food items."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFoods();
  }, [loadFoods]);

  const filteredFoods = foods.filter((food) => {
    const matchesSearch =
      food.name.toLowerCase().includes(search.toLowerCase()) ||
      food.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || food.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
    setShowForm(true);
  };

  const openEditForm = (food: Food) => {
    setEditingId(food._id);
    setForm({
      name: food.name,
      slug: food.slug,
      category: food.category,
      description: food.description,
      shortDescription: food.shortDescription || "",
      location: food.location,
      image: food.image || "",
      highlights: food.highlights.join(", "),
      featured: food.featured,
    });
    setError("");
    setMessage("");
    setShowForm(true);
  };

  const handleNameChange = (value: string) => {
    setForm((previous) => ({
      ...previous,
      name: value,
      slug: editingId
        ? previous.slug
        : value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const payload: Partial<Food> = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        category: form.category,
        description: form.description.trim(),
        shortDescription: form.shortDescription.trim(),
        location: form.location.trim(),
        image: form.image.trim(),
        highlights: form.highlights
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        featured: form.featured,
      };

      if (editingId) {
        await updateFood(editingId, payload);
        setMessage("Food item updated successfully!");
      } else {
        await createFood(payload);
        setMessage("Food item created successfully!");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadFoods();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this food item?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");
      await deleteFood(id);
      setMessage("Food item deleted successfully!");
      await loadFoods();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete food item."
      );
    }
  };

  const getCategoryLabel = (value: string) => {
    return categories.find((category) => category.value === value)?.label || value;
  };

  return (
    <div className="min-h-screen bg-orange-50/50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-orange-600">
              <Utensils size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Content Management
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Food Management
            </h1>

            <p className="mt-2 text-gray-600">
              Manage local food, street food, sweets and restaurants.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <Plus size={19} />
            Add Food
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && !showForm && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Food Items</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {foods.length}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Featured Items</p>
            <p className="mt-2 text-3xl font-bold text-orange-600">
              {foods.filter((food) => food.featured).length}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Categories</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {new Set(foods.map((food) => food.category)).size}
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search food name or location..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-orange-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Food Cards */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <Loader2 className="animate-spin text-orange-600" size={32} />
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white py-16 text-center">
            <Utensils className="mx-auto mb-4 text-orange-300" size={42} />
            <h2 className="text-lg font-semibold text-gray-800">
              No food items found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Add a new item or change your search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFoods.map((food) => (
              <div
                key={food._id}
                className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-52 bg-orange-100">
                  {food.image ? (
                    <Image
                      src={food.image}
                      alt={food.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Utensils size={48} className="text-orange-300" />
                    </div>
                  )}

                  {food.featured && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-yellow-950">
                      <Star size={13} fill="currentColor" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                      {getCategoryLabel(food.category)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {food.location}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900">
                    {food.name}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                    {food.shortDescription || food.description}
                  </p>

                  {food.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {food.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={`${highlight}-${index}`}
                          className="rounded-lg bg-gray-100 px-2 py-1 text-xs text-gray-600"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => openEditForm(food)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-50 px-3 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(food._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId ? "Edit Food Item" : "Add New Food"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Enter the food details below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close form"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Food Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(event) => handleNameChange(event.target.value)}
                      placeholder="Example: Dalma"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Slug *
                    </label>
                    <input
                      required
                      value={form.slug}
                      onChange={(event) =>
                        setForm({ ...form, slug: event.target.value })
                      }
                      placeholder="dalma"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Category *
                    </label>
                    <select
                      required
                      value={form.category}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          category: event.target.value as Food["category"],
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Location *
                    </label>
                    <input
                      required
                      value={form.location}
                      onChange={(event) =>
                        setForm({ ...form, location: event.target.value })
                      }
                      placeholder="Bhubaneswar"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Short Description
                  </label>
                  <input
                    value={form.shortDescription}
                    onChange={(event) =>
                      setForm({ ...form, shortDescription: event.target.value })
                    }
                    placeholder="A short introduction..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    placeholder="Describe this food item..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) =>
                      setForm({ ...form, image: event.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Highlights
                  </label>
                  <input
                    value={form.highlights}
                    onChange={(event) =>
                      setForm({ ...form, highlights: event.target.value })
                    }
                    placeholder="Traditional, Popular, Spicy (comma separated)"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Separate each highlight with a comma.
                  </p>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-orange-50 p-4">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      setForm({ ...form, featured: event.target.checked })
                    }
                    className="h-4 w-4 accent-orange-600"
                  />
                  <span className="text-sm font-semibold text-gray-800">
                    Mark as featured food
                  </span>
                </label>

                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setError("");
                    }}
                    className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving && <Loader2 size={17} className="animate-spin" />}
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Food"
                        : "Create Food"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
