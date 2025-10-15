import React from "react";

const BenefitCard = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <div className='bg-[#FF6B35]/15 rounded-2xl p-3 mb-4'><div className='text-[#FF6B35]'>{icon}</div></div>
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default BenefitCard;
