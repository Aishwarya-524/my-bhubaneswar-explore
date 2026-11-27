
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Bus,
  Plane,
  Train,
  MapPin,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ExternalLink,
  Star,
  Link as LinkIcon,
  Loader2,
} from "lucide-react";

import {
  getTransportOptions,
  createTransport,
  updateTransport,
  deleteTransport,
  type TransportOption,
  type TransportCategory,
  type TransportLink,
} from "@/lib/transportApi";

interface TransportFormState {
  name: string;
  slug: string;
  category: TransportCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  highlights: string;
  featured: boolean;
  usefulLinks: TransportLink[];
}

const initialForm: TransportFormState = {
  name: "",
  slug: "",
  category: "bus",
  description: "",
  shortDescription: "",
  location: "",
  image: "",
  highlights: "",
  featured: false,
  usefulLinks: [],
};

const categories: TransportCategory[] = [
  "bus",
  "railway",
  "airport",
  "local",
];

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCategoryIcon(category: TransportCategory) {
  switch (category) {
    case "bus":
      return Bus;
    case "railway":
      return Train;
    case "airport":
      return Plane;
    default:
      return MapPin;
  }
}

export default function TransportManagementClient() {
  const [transportOptions, setTransportOptions] = useState<TransportOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TransportFormState>(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTransport = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getTransportOptions();
      setTransportOptions(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load transport options."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTransport();
  }, [loadTransport]);

  const filteredTransport = useMemo(() => {
    return transportOptions.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [transportOptions, search, categoryFilter]);

  const resetForm = () => {
    setForm({
      ...initialForm,
      usefulLinks: [],
    });
    setEditingId(null);
    setError("");
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (item: TransportOption) => {
    setEditingId(item._id || null);

    setForm({
      name: item.name,
      slug: item.slug,
      category: item.category,
      description: item.description,
      shortDescription: item.shortDescription,
      location: item.location,
      image: item.image || "",
      highlights: (item.highlights || []).join("\n"),
      featured: item.featured,
      usefulLinks: item.usefulLinks || [],
    });

    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setIsModalOpen(false);
    resetForm();
  };

  const handleNameChange = (value: string) => {
    setForm((previous) => ({
      ...previous,
      name: value,
      slug: editingId ? previous.slug : createSlug(value),
    }));
  };

  const updateUsefulLink = (
    index: number,
    field: keyof TransportLink,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      usefulLinks: previous.usefulLinks.map((link, i) =>
        i === index ? { ...link, [field]: value } : link
      ),
    }));
  };

  const addUsefulLink = () => {
    setForm((previous) => ({
      ...previous,
      usefulLinks: [
        ...previous.usefulLinks,
        { label: "", url: "", description: "" },
      ],
    }));
  };

  const removeUsefulLink = (index: number) => {
    setForm((previous) => ({
      ...previous,
      usefulLinks: previous.usefulLinks.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload: Partial<TransportOption> = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        category: form.category,
        description: form.description.trim(),
        shortDescription: form.shortDescription.trim(),
        location: form.location.trim(),
        image: form.image.trim(),
        highlights: form.highlights
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        featured: form.featured,
        usefulLinks: form.usefulLinks.filter(
          (link) =>
            link.label.trim() &&
            link.url.trim() &&
            link.description.trim()
        ),
      };

      if (editingId) {
        await updateTransport(editingId, payload);
        setSuccess("Transport option updated successfully!");
      } else {
        await createTransport(payload);
        setSuccess("Transport option created successfully!");
      }

      setIsModalOpen(false);
      resetForm();
      await loadTransport();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save transport option."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: TransportOption) => {
    if (!item._id) {
      setError("Transport ID is missing.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");
      await deleteTransport(item._id);
      setSuccess("Transport option deleted successfully!");
      await loadTransport();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete transport option."
      );
    }
  };

  const busCount = transportOptions.filter(
    (item) => item.category === "bus"
  ).length;

  const railwayCount = transportOptions.filter(
    (item) => item.category === "railway"
  ).length;

  const airportCount = transportOptions.filter(
    (item) => item.category === "airport"
  ).length;

  const localCount = transportOptions.filter(
    (item) => item.category === "local"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Transport Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage buses, railway, airport and local transport information.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          <Plus size={18} />
          Add Transport
        </button>
      </div>

      {/* Messages */}
      {error && !isModalOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Options", count: transportOptions.length, icon: MapPin },
          { label: "Bus Services", count: busCount, icon: Bus },
          { label: "Railway", count: railwayCount, icon: Train },
          { label: "Airport / Local", count: airportCount + localCount, icon: Plane },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.count}
                  </p>
                </div>
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search transport options..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Transport cards */}
      {loading ? (
        <div className="flex items-center justify-center rounded-2xl bg-white py-20">
          <Loader2 className="animate-spin text-orange-600" size={32} />
        </div>
      ) : filteredTransport.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <MapPin className="mx-auto text-gray-400" size={38} />
          <h3 className="mt-4 text-lg font-semibold text-gray-800">
            No transport options found
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Add a transport option or change your search filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTransport.map((item) => {
            const Icon = getCategoryIcon(item.category);

            return (
              <div
                key={item._id || item.slug}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-44 bg-orange-50">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-orange-400">
                      <Icon size={54} />
                    </div>
                  )}

                  {item.featured && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-950">
                      <Star size={13} fill="currentColor" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-orange-700">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400">
                      {item.usefulLinks?.length || 0} useful links
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                      <MapPin size={14} />
                      {item.location}
                    </p>
                  </div>

                  <p className="line-clamp-3 text-sm leading-6 text-gray-600">
                    {item.shortDescription}
                  </p>

                  {item.highlights?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={`${highlight}-${index}`}
                          className="rounded-lg bg-gray-100 px-2 py-1 text-xs text-gray-600"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => openEditModal(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-orange-200 px-3 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-50"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4">
          <div className="mx-auto my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId ? "Edit Transport Option" : "Add Transport Option"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the transport information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Transport Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(event) => handleNameChange(event.target.value)}
                    placeholder="e.g. Mo Bus"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Slug *
                  </label>
                  <input
                    required
                    value={form.slug}
                    onChange={(event) =>
                      setForm({ ...form, slug: createSlug(event.target.value) })
                    }
                    placeholder="mo-bus"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    required
                    value={form.category}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        category: event.target.value as TransportCategory,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Location *
                  </label>
                  <input
                    required
                    value={form.location}
                    onChange={(event) =>
                      setForm({ ...form, location: event.target.value })
                    }
                    placeholder="e.g. Bhubaneswar"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Short Description *
                </label>
                <input
                  required
                  value={form.shortDescription}
                  onChange={(event) =>
                    setForm({ ...form, shortDescription: event.target.value })
                  }
                  placeholder="A short summary of this transport service"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe the transport service..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(event) =>
                    setForm({ ...form, image: event.target.value })
                  }
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Highlights
                </label>
                <textarea
                  rows={3}
                  value={form.highlights}
                  onChange={(event) =>
                    setForm({ ...form, highlights: event.target.value })
                  }
                  placeholder={"Enter one highlight per line\nAffordable fares\nDaily service"}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                />
                <p className="mt-1 text-xs text-gray-400">
                  Enter each highlight on a separate line.
                </p>
              </div>

              {/* Useful Links */}
              <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                      <LinkIcon size={17} />
                      Useful Links
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Add official websites, booking links or other resources.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={addUsefulLink}
                    className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700 hover:bg-orange-100"
                  >
                    <Plus size={15} />
                    Add Link
                  </button>
                </div>

                {form.usefulLinks.length === 0 && (
                  <p className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-500">
                    No useful links added yet.
                  </p>
                )}

                {form.usefulLinks.map((link, index) => (
                  <div
                    key={index}
                    className="space-y-3 rounded-xl bg-gray-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-gray-700">
                        Link {index + 1}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeUsefulLink(index)}
                        className="rounded-lg p-1 text-red-500 hover:bg-red-50"
                        aria-label={`Remove link ${index + 1}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <input
                      value={link.label}
                      onChange={(event) =>
                        updateUsefulLink(index, "label", event.target.value)
                      }
                      placeholder="Link label (e.g. Official Website)"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500"
                    />

                    <input
                      type="url"
                      value={link.url}
                      onChange={(event) =>
                        updateUsefulLink(index, "url", event.target.value)
                      }
                      placeholder="https://example.com"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500"
                    />

                    <input
                      value={link.description}
                      onChange={(event) =>
                        updateUsefulLink(
                          index,
                          "description",
                          event.target.value
                        )
                      }
                      placeholder="Short link description"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500"
                    />
                  </div>
                ))}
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
                <span className="text-sm font-medium text-gray-800">
                  Mark as featured transport option
                </span>
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                >
                  {saving && <Loader2 size={17} className="animate-spin" />}
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Transport"
                      : "Create Transport"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
