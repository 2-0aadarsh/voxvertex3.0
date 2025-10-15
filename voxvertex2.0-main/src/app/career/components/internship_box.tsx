"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

const CareerBox = ({ icon, name, category, type, duration, description, location }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ----------- CARD ----------- */}
      <div
        onClick={() => setOpen(true)}
        className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-300 hover:shadow-md transition-all duration-300 w-full h-full flex flex-col justify-between cursor-pointer"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-[#FF6B35]/15 rounded-2xl p-2 sm:p-3 mb-4">
              <div className="text-[#FF6B35]">{icon}</div>
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">{name}</h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs sm:text-sm">{category}</span>
            <span className="bg-[#FF6B35]/15 text-red-600 px-3 py-1 rounded-md text-xs sm:text-sm">{type}</span>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs sm:text-sm">
              {duration}
            </span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2">{description}</p>
        </div>

        <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
          <span className="bg-gray-100 px-2 py-1 rounded-md text-gray-600">{location}</span>
          <span className="text-[#FF6B35] font-medium hover:underline">
            View Details →
          </span>
        </div>
      </div>

      {/* ----------- MODAL ----------- */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 sm:p-8 relative shadow-lg overflow-y-auto max-h-[90vh]">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={22} />
            </button>

            {/* Icon and Title */}
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#FF6B35]/15 rounded-2xl p-2 sm:p-3">
                <div className="text-[#FF6B35]">{icon}</div>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold">{name}</h2>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6 text-sm sm:text-base">{description}</p>

            {/* Fixed Bullet Points */}
            <h3 className="font-semibold text-lg mb-2">Responsibilities</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm sm:text-base">
              <li>Develop and maintain web applications using MERN stack</li>
              <li>Build and integrate RESTful APIs</li>
              <li>Collaborate with team members to implement UI</li>
              <li>Write clean, maintainable code following best practices</li>
              <li>Participate in code reviews and debugging</li>
            </ul>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <button
                className="bg-[#FF6B35] text-white px-5 py-2 rounded-lg hover:bg-[#ff7b4b] w-full sm:w-[70%]"
                onClick={() => alert("Apply Now clicked!")}
              >
                Apply Now
              </button>
              <button
                className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-100 w-full sm:w-[25%]"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CareerBox;
