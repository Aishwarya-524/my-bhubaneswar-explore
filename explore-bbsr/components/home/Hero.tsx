
import { MapPin, Utensils, Compass } from "lucide-react";

import ButtonLink from "@/components/ui/ButtonLink";
import SearchBar from "@/components/home/SearchBar";

export default function Hero() {
  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden bg-gray-900 sm:min-h-[700px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Location Label */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
            <MapPin size={16} className="text-orange-400" />
            <span>Odisha, India</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            Discover the
            <span className="block text-orange-400">
              Soul of Bhubaneswar
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
            Explore ancient temples, beautiful heritage sites, delicious
            Odia cuisine, peaceful cafés and the hidden gems of the
            Temple City.
          </p>

          {/* Reusable Search Bar */}
          <div className="mt-9">
            <SearchBar />
          </div>

          {/* Action Links */}
          <div className="mt-7 flex flex-wrap gap-4">
            <ButtonLink href="/places" size="lg">
              <Compass size={18} />
              Explore Places
            </ButtonLink>

            <ButtonLink
              href="/food"
              size="lg"
              variant="outline"
              className="border-white text-white hover:border-white hover:bg-white/10"
            >
              <Utensils size={18} />
              Explore Food
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
