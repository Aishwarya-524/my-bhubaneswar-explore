
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  MapPin,
  Utensils,
  Coffee,
  CalendarDays,
  Newspaper,
  Bus,
  LogOut,
  Menu,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import {
  getAdminProfile,
  logoutAdmin,
  type Admin,
} from "@/lib/adminApi";

const navigation = [
  {
    name: "Overview",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Places",
    href: "/admin/dashboard/places",
    icon: MapPin,
  },
  {
    name: "Food",
    href: "/admin/dashboard/food",
    icon: Utensils,
  },
  {
    name: "Cafes",
    href: "/admin/dashboard/cafes",
    icon: Coffee,
  },
  {
    name: "Events",
    href: "/admin/dashboard/events",
    icon: CalendarDays,
  },
  {
    name: "News",
    href: "/admin/dashboard/news",
    icon: Newspaper,
  },
  {
    name: "Transport",
    href: "/admin/dashboard/transport",
    icon: Bus,
  },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [admin, setAdmin] = useState<Admin | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check admin authentication
  useEffect(() => {
    let isMounted = true;

    const checkAuthentication = async () => {
      try {
        const response = await getAdminProfile();

        if (isMounted) {
          setAdmin(response.admin);
        }
      } catch {
        if (isMounted) {
          router.replace("/admin/login");
        }
      } finally {
        if (isMounted) {
          setCheckingAuth(false);
        }
      }
    };

    checkAuthentication();

    return () => {
      isMounted = false;
    };
  }, [router]);

  // Admin logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logoutAdmin();

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Admin logout failed:", error);
      setLoggingOut(false);
    }
  };

  // Authentication loading screen
  if (checkingAuth || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50">
        <div className="text-center">
          <Loader2
            size={36}
            className="mx-auto animate-spin text-orange-600"
          />
          <p className="mt-4 text-sm font-medium text-gray-600">
            Verifying admin session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:hidden">
        <Link href="/admin/dashboard" className="text-xl font-bold">
          Explore<span className="text-orange-600">BBSR</span>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <Link href="/admin/dashboard" className="text-2xl font-bold">
            Explore<span className="text-orange-600">BBSR</span>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Admin Information */}
        <div className="border-b border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
              <ShieldCheck size={23} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {admin.name}
              </p>
              <p className="truncate text-xs text-gray-500">
                {admin.email}
              </p>
              <p className="mt-1 text-xs font-medium capitalize text-orange-600">
                {admin.role}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Management
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/admin/dashboard" &&
                pathname.startsWith(item.href + "/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-orange-50 text-orange-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-orange-600"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-100 p-4">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={19} className="animate-spin" />
            ) : (
              <LogOut size={19} />
            )}

            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-64">
        {/* Desktop Topbar */}
        <header className="hidden h-20 items-center justify-between border-b border-gray-200 bg-white px-8 lg:flex">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-sm text-gray-500">
              Manage your ExploreBBSR website.
            </p>
          </div>

          <Link
            href="/"
            target="_blank"
            className="text-sm font-medium text-orange-600 transition hover:text-orange-700"
          >
            View Website ↗
          </Link>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
