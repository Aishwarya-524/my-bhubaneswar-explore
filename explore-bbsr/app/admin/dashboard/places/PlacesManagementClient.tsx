
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  MapPin,
  Loader2,
  ArrowLeft,
  X,
  Star,
} from "lucide-react";

import {
  getPlaces,
  createPlace,
  updatePlace,
  deletePlace,
} from "@/lib/placeApi";

import type { Place } from "@/lib/placeApi";

const initialForm = {
  name: "",
  slug: "",
  category: "temples" as Place["category"],
  description: "",
  shortDescription: "",
  location: "",
  image: "",
  highlights: "",
  featured: false,
};

export default function AdminPlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadPlaces = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getPlaces();
      setPlaces(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load places.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const openCreateForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (place: Place) => {
    setForm({
      name: place.name,
      slug: place.slug,
      category: place.category,
      description: place.description,
      shortDescription: place.shortDescription || "",
      location: place.location,
      image: place.image || "",
      highlights: place.highlights.join(", "),
      featured: place.featured,
    });

    setEditingId(place._id);
    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNameChange = (value: string) => {
    setForm((previous) => ({
      ...previous,
      name: value,
      slug: editingId
        ? previous.slug
        : value.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        highlights: form.highlights
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await updatePlace(editingId, payload);
        setSuccess("Place updated successfully.");
      } else {
        await createPlace(payload);
        setSuccess("Place created successfully.");
      }

      resetForm();
      await loadPlaces();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save place.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (place: Place) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${place.name}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");
      await deletePlace(place._id);
      setSuccess(`${place.name} deleted successfully.`);
      await loadPlaces();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete place.");
    }
  };

  const filteredPlaces = places.filter((place) => {
    const searchText = search.toLowerCase();

    return (
      place.name.toLowerCase().includes(searchText) ||
      place.location.toLowerCase().includes(searchText) ||
      place.category.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <h1 className="text-2xl font-bold text-gray-900">
            Places Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all your ExploreBBSR place cards from here.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700"
        >
          <Plus size={18} />
          Add New Place
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {editingId ? "Edit Place" : "Add New Place"}
              </h2>
              <p className="text-sm text-gray-500">
                Enter the details for your place card.
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Place Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="Lingaraj Temple"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Slug *
              </label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="lingaraj-temple"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as Place["category"],
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
              >
                <option value="temples">Temples</option>
                <option value="heritage">Heritage</option>
                <option value="nature">Nature</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Location *
              </label>
              <input
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="Bhubaneswar"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Short Description
              </label>
              <input
                value={form.shortDescription}
                onChange={(e) =>
                  setForm({ ...form, shortDescription: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="A short introduction"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Full Description *
              </label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="Describe this place..."
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Image URL
              </label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Highlights
              </label>
              <input
                value={form.highlights}
                onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-orange-500"
                placeholder="Architecture, History, Photography (comma separated)"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 accent-orange-600"
            />
            Show this place as featured
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Place"
                  : "Create Place"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search and Count */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">All Places</h2>
          <p className="text-sm text-gray-500">
            {filteredPlaces.length} places found
          </p>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search places..."
            className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {/* Place Cards */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={32} className="animate-spin text-orange-600" />
        </div>
      ) : filteredPlaces.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <MapPin size={36} className="mx-auto mb-3 text-gray-400" />
          <h3 className="font-semibold text-gray-800">No places found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Add a new place or try another search.
          </p>
          <button
            onClick={openCreateForm}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <Plus size={16} />
            Add Place
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredPlaces.map((place) => (
            <article
              key={place._id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* Card Image */}
              <div className="relative h-48 bg-orange-50">
                {place.image ? (
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <MapPin size={42} className="text-orange-300" />
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-orange-700 shadow-sm">
                  {place.category}
                </span>

                {place.featured && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-950 shadow-sm">
                    <Star size={12} fill="currentColor" />
                    Featured
                  </span>
                )}
              </div>

              {/* Card Details */}
              <div className="space-y-3 p-5">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {place.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} />
                    {place.location}
                  </p>
                </div>

                <p className="min-h-10 text-sm leading-6 text-gray-600">
                  {place.shortDescription || place.description}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xs text-gray-400">
                    {place.featured ? "Featured place" : "Regular place"}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditForm(place)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(place)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
