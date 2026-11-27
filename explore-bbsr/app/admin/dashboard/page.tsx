export const instant = false;

import Link from "next/link";
import {
  MapPin,
  Utensils,
  Coffee,
  CalendarDays,
  Newspaper,
  Bus,
  ArrowRight,
  LayoutDashboard,
  ExternalLink,
} from "lucide-react";

const managementItems = [
  {
    title: "Places",
    description: "Manage tourist places, temples, heritage and nature spots.",
    href: "/admin/dashboard/places",
    icon: MapPin,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Food",
    description: "Manage restaurants, local cuisine and food listings.",
    href: "/admin/dashboard/food",
    icon: Utensils,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Cafes",
    description: "Manage cafes and coffee shops around Bhubaneswar.",
    href: "/admin/dashboard/cafes",
    icon: Coffee,
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Events",
    description: "Create and update upcoming city events.",
    href: "/admin/dashboard/events",
    icon: CalendarDays,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "News",
    description: "Publish and manage Bhubaneswar news articles.",
    href: "/admin/dashboard/news",
    icon: Newspaper,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Transport",
    description: "Manage bus, train, flight and other transport details.",
    href: "/admin/dashboard/transport",
    icon: Bus,
    color: "bg-pink-100 text-pink-700",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
              <LayoutDashboard size={14} />
              Administration
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome to ExploreBBSR!
            </h1>

            <p className="mt-2 max-w-xl text-sm text-orange-50 sm:text-base">
              Manage your website content, update city information and keep
              Bhubaneswar explorers informed.
            </p>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
          >
            Visit Website
            <ExternalLink size={17} />
          </Link>
        </div>
      </section>

      {/* Page Heading */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-900">
            Content Management
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose a section to create, update or delete website content.
          </p>
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {managementItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <ArrowRight
                    size={20}
                    className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-orange-600"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <p className="mt-4 text-sm font-semibold text-orange-600">
                  Manage {item.title}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Admin Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">
          Dashboard Information
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Website</p>
            <p className="mt-1 font-semibold text-gray-900">
              ExploreBBSR
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Admin Panel</p>
            <p className="mt-1 font-semibold text-green-700">
              Authentication Active
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
