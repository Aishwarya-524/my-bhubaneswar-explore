
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Star,
  Loader2,
  MapPin,
  Clock,
} from "lucide-react";

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  type CityEvent,
  type EventCategory,
} from "@/lib/eventApi";

const categories: { value: EventCategory; label: string }[] = [
  { value: "cultural", label: "Cultural" },
  { value: "music", label: "Music" },
  { value: "food", label: "Food" },
  { value: "community", label: "Community" },
  { value: "exhibition", label: "Exhibition" },
];

const emptyForm = {
  title: "",
  slug: "",
  category: "cultural" as EventCategory,
  description: "",
  excerpt: "",
  venue: "",
  image: "",
  startDate: "",
  endDate: "",
  startTime: "",
  price: "",
  featured: false,
  status: "draft" as CityEvent["status"],
};

type EventForm = typeof emptyForm;

export default function EventManagementClient() {
  const [events, setEvents] = useState<CityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<EventForm>(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEvents();
      setEvents(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load events."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const filteredEvents = events.filter((event) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(searchValue) ||
      event.venue.toLowerCase().includes(searchValue);

    const matchesCategory =
      categoryFilter === "all" || event.category === categoryFilter;

    const matchesStatus =
      statusFilter === "all" || event.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
    setShowForm(true);
  };

  const openEditForm = (event: CityEvent) => {
    setEditingId(event._id);

    setForm({
      title: event.title,
      slug: event.slug,
      category: event.category,
      description: event.description,
      excerpt: event.excerpt || "",
      venue: event.venue,
      image: event.image || "",
      startDate: event.startDate?.slice(0, 10) || "",
      endDate: event.endDate?.slice(0, 10) || "",
      startTime: event.startTime || "",
      price: event.price || "",
      featured: event.featured,
      status: event.status,
    });

    setError("");
    setMessage("");
    setShowForm(true);
  };

  const handleTitleChange = (value: string) => {
    setForm((previous) => ({
      ...previous,
      title: value,
      slug: editingId
        ? previous.slug
        : value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (form.endDate && form.startDate && form.endDate < form.startDate) {
        setError("End date cannot be earlier than start date.");
        setSaving(false);
        return;
      }

      const payload: Partial<CityEvent> = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category,
        description: form.description.trim(),
        excerpt: form.excerpt.trim(),
        venue: form.venue.trim(),
        image: form.image.trim(),
        startDate: form.startDate || null,
        endDate: form.endDate || null,
        startTime: form.startTime || null,
        price: form.price.trim(),
        featured: form.featured,
        status: form.status,
      };

      if (editingId) {
        await updateEvent(editingId, payload);
        setMessage("Event updated successfully!");
      } else {
        await createEvent(payload);
        setMessage("Event created successfully!");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

      await loadEvents();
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
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteEvent(id);
      setMessage("Event deleted successfully!");

      await loadEvents();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete event."
      );
    }
  };

  const getCategoryLabel = (value: string) =>
    categories.find((category) => category.value === value)?.label || value;

  const formatDate = (date: string | null) => {
    if (!date) return "Date not set";

    const parsedDate = new Date(`${date.slice(0, 10)}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return "Date not set";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-orange-50/50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-orange-600">
              <CalendarDays size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Content Management
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Events Management
            </h1>

            <p className="mt-2 text-gray-600">
              Create and manage cultural events, music, exhibitions and city activities.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <Plus size={19} />
            Add Event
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
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Events</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {events.length}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Published</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {events.filter((event) => event.status === "published").length}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Drafts</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {events.filter((event) => event.status === "draft").length}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Featured Events</p>
            <p className="mt-2 text-3xl font-bold text-orange-600">
              {events.filter((event) => event.featured).length}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search event title or venue..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-orange-500"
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

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {/* Event Cards */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <Loader2 className="animate-spin text-orange-600" size={32} />
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white py-16 text-center">
            <CalendarDays className="mx-auto mb-4 text-orange-300" size={42} />
            <h2 className="text-lg font-semibold text-gray-800">
              No events found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Add a new event or change your search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-52 bg-orange-100">
                  {event.image ? (
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <CalendarDays size={48} className="text-orange-300" />
                    </div>
                  )}

                  {event.featured && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-yellow-950">
                      <Star size={13} fill="currentColor" />
                      Featured
                    </span>
                  )}

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                      event.status === "published"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {event.status === "published" ? "Published" : "Draft"}
                  </span>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                      {getCategoryLabel(event.category)}
                    </span>

                    <span className="text-xs text-gray-500">
                      {event.price || "Price not set"}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900">
                    {event.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                    {event.excerpt || event.description}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <MapPin size={15} className="shrink-0 text-orange-500" />
                      {event.venue}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays size={15} className="shrink-0 text-orange-500" />
                      {formatDate(event.startDate)}
                      {event.endDate && ` - ${formatDate(event.endDate)}`}
                    </p>

                    {event.startTime && (
                      <p className="flex items-center gap-2">
                        <Clock size={15} className="shrink-0 text-orange-500" />
                        {event.startTime}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => openEditForm(event)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-50 px-3 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-100"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(event._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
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
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4">
            <div className="mx-auto my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId ? "Edit Event" : "Add New Event"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Enter the event details below.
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

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Title and Slug */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Event Title *
                    </label>
                    <input
                      required
                      value={form.title}
                      onChange={(event) => handleTitleChange(event.target.value)}
                      placeholder="Example: Konark Dance Festival"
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
                      placeholder="konark-dance-festival"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Category and Venue */}
                <div className="grid gap-5 sm:grid-cols-2">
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
                          category: event.target.value as EventCategory,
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
                      Venue *
                    </label>
                    <input
                      required
                      value={form.venue}
                      onChange={(event) =>
                        setForm({ ...form, venue: event.target.value })
                      }
                      placeholder="Bhubaneswar"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Dates and Time */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={(event) =>
                        setForm({ ...form, startDate: event.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      End Date
                    </label>
                    <input
                      type="date"
                      min={form.startDate || undefined}
                      value={form.endDate}
                      onChange={(event) =>
                        setForm({ ...form, endDate: event.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={form.startTime}
                      onChange={(event) =>
                        setForm({ ...form, startTime: event.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Ticket Price
                    </label>
                    <input
                      value={form.price}
                      onChange={(event) =>
                        setForm({ ...form, price: event.target.value })
                      }
                      placeholder="Free / ₹200 / ₹500 onwards"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.excerpt}
                    onChange={(event) =>
                      setForm({ ...form, excerpt: event.target.value })
                    }
                    placeholder="A short introduction to this event..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Full Description */}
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
                    placeholder="Describe the event..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Event Image URL
                  </label>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) =>
                      setForm({ ...form, image: event.target.value })
                    }
                    placeholder="https://example.com/event-image.jpg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Featured and Status */}
                <div className="grid gap-4 sm:grid-cols-2">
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
                      Mark as featured event
                    </span>
                  </label>

                  <div className="rounded-xl bg-orange-50 p-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Publication Status
                    </label>
                    <select
                      value={form.status}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          status: event.target.value as CityEvent["status"],
                        })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-orange-500"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                {/* Form Actions */}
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
                    {saving && (
                      <Loader2 size={17} className="animate-spin" />
                    )}

                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Event"
                        : "Create Event"}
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
