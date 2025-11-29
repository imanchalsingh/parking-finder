import { ParkingCard } from "./ParkingCard";

export function ParkingList({ parkings, onParkingSelect, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg animate-pulse overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="h-32 bg-linear-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700"></div>

            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
                <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
                <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
              </div>
              <div className="h-2 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!parkings || parkings.length === 0) {
    return (
      <div className="text-center py-12 animate-slide-in">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-4 bg-linear-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-blue-600 dark:text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No parking spots found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Try searching for a different location or increasing the search radius.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {parkings.map((parking, index) => (
        <div
          key={parking.id}
          className="animate-slide-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <ParkingCard parking={parking} onCardClick={onParkingSelect} />
        </div>
      ))}
    </div>
  );
}
