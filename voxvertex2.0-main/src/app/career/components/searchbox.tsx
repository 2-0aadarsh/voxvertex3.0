"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

const categories = ["All", "Engineering", "Marketing", "Sales", "Design", "Customer Success"];
const types = ["All", "Full-time", "Internship", "Contract"];

const FilterBar = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="m-3 p-4 bg-white rounded-xl border border-gray-200 shadow-sm w-[95vw]">

      <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3 mb-4">
        <Search className="text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search positions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition
              ${
                selectedCategory === cat
                  ? "bg-orange-400 text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Type Filter */}
      <div className="flex flex-wrap gap-2">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition
              ${
                selectedType === type
                  ? "bg-orange-400 text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
