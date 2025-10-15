import React from "react";

export default function FutureOpportunities() {
  return (
    <div className="w-full flex justify-center my-3">
      <div className="m-4 border border-orange-200 rounded-lg p-10 text-center bg-white">
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">
          Interested in Future Opportunities?
        </h2>
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Do not see an internship that matches your skills? We are always looking
          for talented individuals passionate about transforming the events
          industry. Send us your resume and we will keep you in mind.
        </p>
        <button
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-md w-full md:w-auto transition duration-300"
        >
          Send Us Your Resume
        </button>
      </div>
    </div>
  );
}
