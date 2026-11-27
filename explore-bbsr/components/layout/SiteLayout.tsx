
"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import Header from "./Header";
import Footer from "./Footer";

function SiteLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Admin pages use their own layout.
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  // Public website layout.
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen">{children}</main>}>
      <SiteLayoutContent>{children}</SiteLayoutContent>
    </Suspense>
  );
}
