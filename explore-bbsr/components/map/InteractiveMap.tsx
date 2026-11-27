
"use client";

import Link from "next/link";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { mapLocations } from "@/data/mapLocations";

const BHUBANESWAR_CENTER: [number, number] = [
  20.2961,
  85.8245,
];

interface InteractiveMapProps {
  activeCategory?: string;
}

const categoryLabels: Record<string, string> = {
  temples: "Temple",
  heritage: "Heritage",
  nature: "Nature",
  shopping: "Shopping",
};

export default function InteractiveMap({
  activeCategory = "all",
}: InteractiveMapProps) {
  const filteredLocations = mapLocations.filter(
    (location) =>
      activeCategory === "all" ||
      location.category === activeCategory
  );

  return (
    <div
      className="h-[450px] w-full overflow-hidden rounded-2xl border border-border"
      role="region"
      aria-label="Interactive map of Bhubaneswar"
    >
      <MapContainer
        key="bhubaneswar-map"
        center={BHUBANESWAR_CENTER}
        zoom={12}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredLocations.map((location) => (
          <Marker
            key={location.id}
            position={[
              location.latitude,
              location.longitude,
            ]}
          >
            <Popup>
              <div className="min-w-[190px]">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
                  {categoryLabels[location.category]}
                </p>

                <h3 className="mt-1 text-base font-bold text-gray-900">
                  {location.name}
                </h3>

                <p className="mt-2 text-sm leading-5 text-gray-600">
                  {location.description}
                </p>

                <Link
                  href={location.href}
                  className="mt-3 inline-block text-sm font-semibold text-orange-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
                >
                  Explore Place →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
