// ============================================
// FILE: src/components/SearchBar.jsx
// ============================================
import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  filteredJobs,
  onJobSelect,
  showResults,
}) => {
  return (
    <div
      className={`transition-all duration-500 flex justify-center ${
        showResults ? "mb-8" : "mt-8"
      }`}
    >
      <div className="w-full max-w-2xl">
        <div className="relative">
          <Search
            className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search your field of training or career..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-4 py-4 text-lg bg-white rounded-2xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-transparent placeholder-gray-400 transition-all"
          />
        </div>

        {searchTerm && !showResults && (
          <div className="mt-2 bg-white rounded-2xl shadow-xl border w-full max-h-96 overflow-y-auto">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <button
                  key={job.id}
                  onClick={() => onJobSelect(job)}
                  className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b last:border-b-0 flex justify-between items-center"
                >
                  <span className="font-medium text-gray-800">{job.area}</span>
                  <span
                    className={`text-sm px-3 py-1 rounded-full ${
                      job.risk < 30
                        ? "bg-green-100 text-green-700"
                        : job.risk < 60
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {job.risk}% risk
                  </span>
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                No matching fields found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
