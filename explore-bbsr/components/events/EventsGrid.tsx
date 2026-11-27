
"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";

import type {
  CityEvent,
  EventCategory,
} from "@/lib/eventApi";

import { getPublishedEvents } from "@/lib/eventApi";

import EventCard from "@/components/events/EventsCard";
import EventSearch from "@/components/events/EventSearch";
import EventFilters from "@/components/events/EventFilters";

export default function EventsGrid() {
  const [events, setEvents] = useState<CityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState<
    "all" | EventCategory
  >("all");

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublishedEvents();
        setEvents(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      activeCategory === "all" ||
      event.category === activeCategory;

    const searchText = searchTerm.trim().toLowerCase();

    const matchesSearch =
      searchText === "" ||
      event.title.toLowerCase().includes(searchText) ||
      event.excerpt.toLowerCase().includes(searchText) ||
      event.description.toLowerCase().includes(searchText) ||
      event.category.toLowerCase().includes(searchText) ||
      event.venue.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="py-16 text-center">
        <CalendarDays
          size={42}
          className="mx-auto animate-pulse text-primary"
        />
        <p className="mt-5 text-sm text-muted">
          Loading events...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-white px-6 py-12 text-center">
        <h3 className="text-xl font-bold text-heading">
          Unable to Load Events
        </h3>
        <p className="mt-3 text-sm text-body">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Search */}
      <div className="mx-auto max-w-2xl">
        <EventSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      </div>

      {/* Category Filters */}
      <div className="mt-8">
        <EventFilters
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Results Count */}
      <div className="mt-8">
        <p className="text-sm text-muted">
          Showing{" "}
          <span className="font-semibold text-heading">
            {filteredEvents.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-heading">
            {events.length}
          </span>{" "}
          events
        </p>
      </div>

      {/* Event Cards */}
      {filteredEvents.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border bg-white px-6 py-16 text-center">
          <CalendarDays
            size={42}
            className="mx-auto text-primary"
          />

          <h3 className="mt-5 text-xl font-bold text-heading">
            No Events Found
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-body">
            We couldn't find any events matching your search.
            Try another keyword or change the category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setActiveCategory("all");
            }}
            className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
