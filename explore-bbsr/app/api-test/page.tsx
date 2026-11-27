export const instant = false;

import { getPlaces } from "@/lib/placeApi";

export default async function ApiTestPage() {
  try {
    const response = await getPlaces();

    return (
      <main className="min-h-screen bg-orange-50 p-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-6 text-3xl font-bold text-gray-900">
            ExploreBBSR API Test
          </h1>

          <p className="mb-6 text-green-700 font-semibold">
            Backend connection successful!
          </p>

          <p className="mb-4 text-gray-700">
            Total Places: {response.totalPlaces}
          </p>

          <div className="grid gap-4">
            {response.data.map((place) => (
              <div
                key={place._id}
                className="rounded-xl bg-white p-5 shadow"
              >
                <h2 className="text-xl font-bold text-gray-900">
                  {place.name}
                </h2>

                <p className="mt-2 text-gray-600">
                  {place.shortDescription || place.description}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Category: {place.category}
                </p>

                <p className="text-sm text-gray-500">
                  Location: {place.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="min-h-screen p-8">
        <h1 className="text-2xl font-bold text-red-600">
          Backend Connection Failed
        </h1>

        <p className="mt-4 text-gray-700">
          {error instanceof Error
            ? error.message
            : "Something went wrong"}
        </p>
      </main>
    );
  }
}