import React from "react";
import { Rocket, Users, Coffee, Globe, Ticket, Gift } from "lucide-react";
import BenefitCard from "./benefitcard";


const BenefitsSection = () => {
  const benefits = [
    {
      icon: <Rocket />,
      title: "Real-World Experience",
      description: "Work on actual projects that impact users",
    },
    {
      icon: <Users />,
      title: "Mentorship",
      description: "Learn from experienced professionals in your field",
    },
    {
      icon: <Coffee />,
      title: "Flexible Schedule",
      description: "Work when you're most productive",
    },
    {
      icon: <Globe />,
      title: "100% Remote",
      description: "Work from anywhere in the world",
    },
    {
      icon: <Ticket />,
      title: "Event Discounts",
      description: "Discounted tickets to events published on our platform",
    },
    {
      icon: <Gift />,
      title: "Certificate & Recommendation",
      description: "Completion certificate and letter of recommendation",
    },
  ];

  return (
    <div className="border border-gray-200 rounded-2xl flex items-center flex-col m-8 p-4">
    <p className='text-3xl'>Internship Benefits</p>
            <p>What you will gain from your internship with Voxvertex</p>
    <div className="bg-gray-50 py-10 px-6 flex justify-center">
        
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
        {benefits.map((benefit, index) => (
          <BenefitCard key={index} {...benefit} />
        ))}
      </div>
    </div>
    </div>
    
  );
};

export default BenefitsSection;
