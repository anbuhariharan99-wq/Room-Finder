"use client";

import { useState } from "react";
import { RoomFilter, PROPERTY_TYPES, TENANT_PREFERENCES } from "@/types";

interface SearchFiltersProps {
  filters: RoomFilter;
  setFilters: (filters: RoomFilter) => void;
}

export default function SearchFilters({
  filters,
  setFilters,
}: SearchFiltersProps) {
  const [showFilters, setShowFilters] = useState(true);

  const handleFilterChange = (key: keyof RoomFilter, value: any) => {
    setFilters({
      ...filters,
      [key]: value || undefined,
    });
  };

  const clearFilters = () => {
    setFilters({});
  };

  return (
    <div className="mb-8">
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      {showFilters && (
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Room title or description"
                value={filters.search || ""}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                placeholder="Enter location"
                value={filters.location || ""}
                onChange={(e) => handleFilterChange("location", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Price
              </label>
              <input
                type="number"
                placeholder="Minimum price"
                value={filters.priceMin || ""}
                onChange={(e) =>
                  handleFilterChange("priceMin", e.target.value ? parseInt(e.target.value) : undefined)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price
              </label>
              <input
                type="number"
                placeholder="Maximum price"
                value={filters.priceMax || ""}
                onChange={(e) =>
                  handleFilterChange("priceMax", e.target.value ? parseInt(e.target.value) : undefined)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Type
              </label>
              <select
                value={filters.propertyType || ""}
                onChange={(e) =>
                  handleFilterChange("propertyType", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Tenant Preference */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tenant Preference
              </label>
              <select
                value={filters.tenantPreference || ""}
                onChange={(e) =>
                  handleFilterChange("tenantPreference", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Preferences</option>
                {TENANT_PREFERENCES.map((pref) => (
                  <option key={pref} value={pref}>
                    {pref}
                  </option>
                ))}
              </select>
            </div>

            {/* BHK */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                BHK
              </label>
              <select
                value={filters.bhkCount || ""}
                onChange={(e) =>
                  handleFilterChange("bhkCount", e.target.value ? parseInt(e.target.value) : undefined)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All BHK</option>
                {[1, 2, 3, 4, 5].map((bhk) => (
                  <option key={bhk} value={bhk}>
                    {bhk} BHK
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
