
"use client";

import { useState } from "react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

import MapLoader from "@/components/map/MapLoader";
import MapFilters from "@/components/map/MapFilters";
import MapLocationList from "@/components/map/MapLocationList";

export default function MapPage() {
  const [activeCategory, setActiveCategory] =
    useState("all");

  return (
    <>
      {/* Map Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50 py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">
              Explore Bhubaneswar
            </Badge>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Explore the City{" "}
              <span className="text-primary">
                on the Map
              </span>
            </h1>

            <p className="mt-6 text-base leading-8 text-body sm:text-lg">
              Discover temples, heritage attractions,
              nature spots and shopping destinations
              across Bhubaneswar using our interactive map.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive Map Section */}
      <section className="section-padding">
        <Container size="xl">
          <SectionHeading
            title="Explore Bhubaneswar Locations"
            subtitle="Select a category to filter locations on the map and in the location list."
          />

          {/* Map Filters */}
          <div className="mt-8">
            <MapFilters
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Map and Location List */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <MapLoader
                activeCategory={activeCategory}
              />
            </div>

            <div className="lg:col-span-1">
              <MapLocationList
                activeCategory={activeCategory}
              />
            </div>
          </div>

          {/* Map Information */}
          <p className="mt-5 text-sm leading-6 text-muted">
            Map locations and coordinates are provided
            for discovery purposes. Please verify the
            exact location before travelling.
          </p>
        </Container>
      </section>
    </>
  );
}
