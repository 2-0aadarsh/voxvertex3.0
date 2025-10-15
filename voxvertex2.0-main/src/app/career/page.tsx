"use client";

import React, { Suspense } from "react";
import Career_box from "./components/career_box";
import Internship_box from "./components/internship_box";
import { Code, Globe2, Heart, Luggage, PenTool, Rocket, Server, User2, Video } from "lucide-react";
import CareerBox from "./components/internship_box";
import { BsGraphUp } from "react-icons/bs";
import BenefitsSection from "./components/benefit";
import FutureOpportunities from "./components/futureopp";
import FilterBar from "./components/searchbox";
import { useAuth } from "@/store/hooks";
import { useGetCurrentUserQuery } from "@/store/slices/authSlice";
import dynamic from "next/dynamic";

// Dynamic import for Navbar
const Navbar = dynamic(() => import("@/components/Navbar"), {
  loading: () => (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-center">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"></div>
    </div>
  ),
  ssr: false,
});

const Career = () => {
  // Authentication hooks
  const { user, isAuthenticated } = useAuth();
  const { data: currentUserData } = useGetCurrentUserQuery();

  // Helper function to get profile image URL
  const getProfileImageUrl = (profileImage: any) => {
    if (!profileImage) return null;
    
    // Handle string URLs
    if (typeof profileImage === "string") {
      if (profileImage.startsWith("http")) return profileImage;
      return `https://res.cloudinary.com/demo/image/fetch/${profileImage}`;
    }
    
    // Handle object with data and contentType (Buffer)
    if (
      typeof profileImage === "object" &&
      profileImage.data &&
      profileImage.contentType
    ) {
      const dataUrl = `data:${
        profileImage.contentType
      };base64,${profileImage.data.toString("base64")}`;
      return dataUrl;
    }
    
    // Handle object with url property
    if (typeof profileImage === "object" && profileImage.url) {
      if (profileImage.url.startsWith("http")) return profileImage.url;
      return `https://res.cloudinary.com/demo/image/fetch/${profileImage.url}`;
    }
    
    return null;
  };

  const jobs = [
    {
      icon: <Code />,
      name: "Full Stack Developer (MERN Stack)",
      category: "Engineering",
      type: "Internship",
      duration: "3 months",
      description:
        "Join our engineering team to build and enhance VoxVertex's event management platform. Work with the MERN stack (MongoDB, Express, React, Node.js) and gain...",
      location: "Remote",
    },
    {
      icon: <Server />,
      name: "DevOps Engineer",
      category: "Engineering",
      type: "Internship",
      duration: "3 months",
      description:
        "Help us build and maintain scalable infrastructure for VoxVertex. Learn about CI/CD, Firebase cloud services, and automation while working with experienced engineers.",
      location: "Remote",
    },
    {
      icon: <PenTool />,
      name: "Content & Copywriter",
      category: "Marketing",
      type: "Internship",
      duration: "3 months",
      description:
        "Craft compelling narratives that resonate with event organizers, speakers, and attendees. Create content that drives engagement and reflects VoxVertex's brand voice.",
      location: "Remote",
    },
    {
      icon: <Video />,
      name: "Video Creator & Editor",
      category: "Marketing",
      type: "Internship",
      duration: "3 months",
      description:
        "Create stunning video content that showcases VoxVertex's platform and customer success stories. From product demos to promotional videos, bring our brand to life.",
      location: "Remote",
    },
    {
      icon: <BsGraphUp />,
      name: "Sales Intern",
      category: "Sales",
      type: "Internship",
      duration: "3 months",
      description:
        "Drive growth by connecting event organizers with VoxVertex's platform. Learn sales fundamentals, build relationships, and help prospects succeed with our solutions.",
      location: "Remote",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen w-full">
      
      {/* Header */}
        <Suspense
          fallback={
            <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"></div>
            </div>
          }
        >
          <Navbar 
            user={user || undefined}
            currentUserData={currentUserData}
            isAuthenticated={isAuthenticated}
            forceHomepageStyle={true}
            getProfileImageUrl={getProfileImageUrl}
          />
        </Suspense>

      {/* ----------- HERO SECTION ----------- */}
      <div className="bg-white flex flex-col justify-center items-center text-center px-4 py-16">
        <div className="bg-[#FF6B35]/15 rounded-2xl p-5 mb-6">
          <Luggage className="text-[#FF6B35]" size={30} />
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold pb-4">Internship Opportunities</h1>
        <p className="text-gray-600 pb-6">Built on Trust. Powered by Simplicity.</p>
        <p className="text-gray-500 max-w-2xl text-sm sm:text-base">
          Launch your career with VoxVertex. Gain real-world experience with a passionate team building tools that connect organizers, speakers, and audiences worldwide.
        </p>
      </div>

      {/* ----------- WHY VOXVERTEX ----------- */}
      <div className="flex flex-col justify-center items-center text-center p-6">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold pb-2">Why VoxVertex?</h2>
        <p className="text-gray-600 mb-8 text-sm sm:text-base">
          We are building something special, and we want you to be part of it
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
          <Career_box Icon={Globe2} name="Remote First" description="Work from anywhere in the world with flexible hours" />
          <Career_box Icon={Rocket} name="Growth & Learning" description="Continuous learning opportunities and career development" />
          <Career_box Icon={Heart} name="Great Perks" description="Event discounts, certificate, and recommendation letter" />
          <Career_box Icon={User2} name="Amazing Team" description="Collaborate with talented, passionate people who care" />
        </div>
      </div>

      <p className="bg-gray-200 h-[1px] my-8 mx-4"></p>

      {/* ----------- INTERNSHIPS ----------- */}
      <div className="flex flex-col justify-center items-center text-center px-4 py-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold pb-2">Available Internships</h2>
        <p className="text-gray-600 mb-6 text-sm sm:text-base">
          Find your perfect internship and start your journey with us
        </p>

        <div className="w-full max-w-5xl mb-8">
          <FilterBar />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
          {jobs.map((job, index) => (
            <CareerBox key={index} {...job} />
          ))}
        </div>
      </div>

      {/* ----------- ADDITIONAL SECTIONS ----------- */}
      <BenefitsSection />
      <FutureOpportunities />
    </div>
  );
};

export default Career;
