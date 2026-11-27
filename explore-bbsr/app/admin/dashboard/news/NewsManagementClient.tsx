
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Newspaper,
  Star,
  CalendarDays,
  Eye,
  FileText,
  Loader2,
  Image as ImageIcon,
  PlusCircle,
} from "lucide-react";

import {
  getAdminNewsArticles,
  createNewsArticle,
  updateNewsArticle,
  deleteNewsArticle,
  type NewsArticle,
  type NewsCategory,
} from "@/lib/newsApi";

type NewsFormData = {
  title: string;
  slug: string;
  category: NewsCategory;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  featured: boolean;
  publishedAt: string;
  status: "draft" | "published";
};

const categories: { label: string; value: NewsCategory }[] = [
  { label: "City Updates", value: "city-updates" },
  { label: "Culture", value: "culture" },
  { label: "Tourism", value: "tourism" },
  { label: "Community", value: "community" },
];

const emptyForm: NewsFormData = {
  title: "",
  slug: "",
  category: "city-updates",
  excerpt: "",
  content: [""],
  image: "",
  author: "ExploreBBSR",
  featured: false,
  publishedAt: new Date().toISOString().slice(0, 10),
  status: "draft",
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(date: string | null) {
  if (!date) return "Not published";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Invalid date";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export default function NewsManagementClient() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(
    null
  );
  const [form, setForm] = useState<NewsFormData>(emptyForm);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

     const response = await getAdminNewsArticles("all");
      setArticles(response.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.slug.toLowerCase().includes(search.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || article.category === categoryFilter;

      const matchesStatus =
        statusFilter === "all" || article.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [articles, search, categoryFilter, statusFilter]);

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((item) => item.status === "published").length,
      drafts: articles.filter((item) => item.status === "draft").length,
      featured: articles.filter((item) => item.featured).length,
    }),
    [articles]
  );

  function openCreateModal() {
    setEditingArticle(null);
    setForm({
      ...emptyForm,
      content: [""],
      publishedAt: new Date().toISOString().slice(0, 10),
    });
    setSlugManuallyEdited(false);
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function openEditModal(article: NewsArticle) {
    setEditingArticle(article);

    setForm({
      title: article.title,
      slug: article.slug,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content?.length ? [...article.content] : [""],
      image: article.image || "",
      author: article.author || "ExploreBBSR",
      featured: article.featured,
      publishedAt: article.publishedAt
        ? new Date(article.publishedAt).toISOString().slice(0, 10)
        : "",
      status: article.status,
    });

    setSlugManuallyEdited(true);
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;

    setModalOpen(false);
    setEditingArticle(null);
    setError("");
  }

  function updateField<K extends keyof NewsFormData>(
    field: K,
    value: NewsFormData[K]
  ) {
    setForm((previous) => {
      const updated = { ...previous, [field]: value };

      if (field === "title" && !slugManuallyEdited) {
        updated.slug = createSlug(String(value));
      }

      return updated;
    });
  }

  function updateParagraph(index: number, value: string) {
    setForm((previous) => ({
      ...previous,
      content: previous.content.map((paragraph, currentIndex) =>
        currentIndex === index ? value : paragraph
      ),
    }));
  }

  function addParagraph() {
    setForm((previous) => ({
      ...previous,
      content: [...previous.content, ""],
    }));
  }

  function removeParagraph(index: number) {
    setForm((previous) => ({
      ...previous,
      content:
        previous.content.length > 1
          ? previous.content.filter((_, currentIndex) => currentIndex !== index)
          : [""],
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const cleanedContent = form.content
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

    if (!form.title.trim()) {
      setError("Please enter a news title.");
      return;
    }

    if (!form.slug.trim()) {
      setError("Please enter a news slug.");
      return;
    }

    if (!form.excerpt.trim()) {
      setError("Please enter a news excerpt.");
      return;
    }

    if (cleanedContent.length === 0) {
      setError("Please add at least one content paragraph.");
      return;
    }

    if (form.publishedAt && Number.isNaN(new Date(form.publishedAt).getTime())) {
      setError("Please enter a valid published date.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim().toLowerCase(),
      category: form.category,
      excerpt: form.excerpt.trim(),
      content: cleanedContent,
      image: form.image.trim(),
      author: form.author.trim() || "ExploreBBSR",
      featured: form.featured,
      publishedAt: form.publishedAt
        ? new Date(`${form.publishedAt}T12:00:00`).toISOString()
        : null,
      status: form.status,
    };

    try {
      setSaving(true);

      if (editingArticle) {
        await updateNewsArticle(editingArticle._id, payload);
        setSuccess("News article updated successfully.");
      } else {
        await createNewsArticle(payload);
        setSuccess("News article created successfully.");
      }

      setModalOpen(false);
      setEditingArticle(null);
      await loadArticles();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(article: NewsArticle) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${article.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(article._id);
      setError("");
      setSuccess("");

      await deleteNewsArticle(article._id);

      setSuccess("News article deleted successfully.");
      await loadArticles();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-orange-50/50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-600">
              <Newspaper size={17} />
              Admin Dashboard
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              News Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create, edit, publish and manage ExploreBBSR news articles.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
          >
            <Plus size={18} />
            Add News Article
          </button>
        </div>

        {/* Alerts */}
        {success && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {error && !modalOpen && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Articles",
              value: stats.total,
              icon: Newspaper,
              color: "bg-orange-100 text-orange-600",
            },
            {
              label: "Published",
              value: stats.published,
              icon: Eye,
              color: "bg-green-100 text-green-600",
            },
            {
              label: "Drafts",
              value: stats.drafts,
              icon: FileText,
              color: "bg-blue-100 text-blue-600",
            },
            {
              label: "Featured",
              value: stats.featured,
              icon: Star,
              color: "bg-yellow-100 text-yellow-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-[1fr_200px_180px]">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by title, slug or excerpt..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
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
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Showing {filteredArticles.length} of {articles.length} articles
          </p>
        </div>

        {/* Article List */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center rounded-2xl border border-orange-100 bg-white">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <Loader2 className="animate-spin" size={20} />
              Loading news articles...
            </div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-orange-100 bg-white px-6 py-16 text-center shadow-sm">
            <Newspaper className="mx-auto text-gray-300" size={42} />

            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              No news articles found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Add your first article or change your search filters.
            </p>

            <button
              type="button"
              onClick={openCreateModal}
              className="mt-5 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              Add News Article
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article._id}
                className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-48 bg-orange-50">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-orange-300">
                      <ImageIcon size={42} />
                    </div>
                  )}

                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold capitalize text-orange-700 shadow-sm">
                      {article.category.replace("-", " ")}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize shadow-sm ${
                        article.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {article.status}
                    </span>
                  </div>

                  {article.featured && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 shadow-sm">
                      <Star size={12} fill="currentColor" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <h2 className="line-clamp-2 text-lg font-bold text-gray-900">
                      {article.title}
                    </h2>

                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-500">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={14} />
                      {formatDate(article.publishedAt)}
                    </span>

                    <span>By {article.author || "ExploreBBSR"}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="max-w-[55%] truncate text-xs text-gray-400">
                      /{article.slug}
                    </span>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(article)}
                        aria-label={`Edit ${article.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-orange-200 text-orange-600 transition hover:bg-orange-50"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(article)}
                        disabled={deletingId === article._id}
                        aria-label={`Delete ${article.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === article._id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4">
          <div className="mx-auto my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl border-b border-gray-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingArticle ? "Edit News Article" : "Add News Article"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter the article details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-6">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* Basic Details */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    News Title *
                  </label>

                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    placeholder="Enter news title"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Slug *
                  </label>

                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(event) => {
                      setSlugManuallyEdited(true);
                      updateField(
                        "slug",
                        createSlug(event.target.value)
                      );
                    }}
                    placeholder="news-article-slug"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />

                  <p className="mt-1 text-xs text-gray-400">
                    Automatically generated from the title. You can edit it.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Category *
                  </label>

                  <select
                    required
                    value={form.category}
                    onChange={(event) =>
                      updateField(
                        "category",
                        event.target.value as NewsCategory
                      )
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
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
                    Author
                  </label>

                  <input
                    type="text"
                    value={form.author}
                    onChange={(event) =>
                      updateField("author", event.target.value)
                    }
                    placeholder="ExploreBBSR"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Short Excerpt *
                  </label>

                  <textarea
                    required
                    rows={3}
                    value={form.excerpt}
                    onChange={(event) =>
                      updateField("excerpt", event.target.value)
                    }
                    placeholder="Write a short summary of the news article..."
                    className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Image URL
                  </label>

                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) =>
                      updateField("image", event.target.value)
                    }
                    placeholder="https://example.com/news-image.jpg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  />

                  {form.image && (
                    <div className="relative mt-3 h-44 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                      <Image
                        src={form.image}
                        alt="News image preview"
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 700px"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Article Content */}
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      Article Content *
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Add each paragraph separately.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={addParagraph}
                    className="inline-flex items-center gap-1 rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-50"
                  >
                    <PlusCircle size={15} />
                    Add Paragraph
                  </button>
                </div>

                <div className="space-y-3">
                  {form.content.map((paragraph, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-gray-200 p-3"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold text-gray-600">
                          Paragraph {index + 1}
                        </label>

                        <button
                          type="button"
                          onClick={() => removeParagraph(index)}
                          className="text-xs font-medium text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>

                      <textarea
                        rows={4}
                        value={paragraph}
                        onChange={(event) =>
                          updateParagraph(index, event.target.value)
                        }
                        placeholder={`Write paragraph ${index + 1}...`}
                        className="w-full resize-y rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Publishing Details */}
              <div className="grid gap-5 border-t border-gray-100 pt-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Published Date
                  </label>

                  <input
                    type="date"
                    value={form.publishedAt}
                    onChange={(event) =>
                      updateField("publishedAt", event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Article Status *
                  </label>

                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateField(
                        "status",
                        event.target.value as "draft" | "published"
                      )
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 md:col-span-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      updateField("featured", event.target.checked)
                    }
                    className="h-4 w-4 accent-orange-600"
                  />

                  <span>
                    <span className="block text-sm font-semibold text-gray-800">
                      Featured Article
                    </span>

                    <span className="mt-1 block text-xs text-gray-500">
                      Highlight this article in the featured news section.
                    </span>
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && <Loader2 size={17} className="animate-spin" />}

                  {saving
                    ? "Saving..."
                    : editingArticle
                      ? "Update Article"
                      : "Create Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
