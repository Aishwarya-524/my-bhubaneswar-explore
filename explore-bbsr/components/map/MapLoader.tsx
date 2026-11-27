
"use client";

import dynamic from "next/dynamic";

const InteractiveMap = dynamic(
  () => import("@/components/map/InteractiveMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[450px] w-full items-center justify-center rounded-2xl bg-secondary text-sm text-muted">
        Loading interactive map...
      </div>
    ),
  }
);

interface MapLoaderProps {
  activeCategory: string;
}

export default function MapLoader({
  activeCategory,
}: MapLoaderProps) {
  return (
    <InteractiveMap activeCategory={activeCategory} />
  );
}
