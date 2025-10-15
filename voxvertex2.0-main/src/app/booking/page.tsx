"use client";

import React, { useState, Suspense, useEffect } from "react";
import { useAuth, useAppSelector } from "@/store/hooks";
import { useGetCurrentUserQuery } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import SpeakerManagementPage from "./components/management";
import SpeakerDatabasePage from "./components/database";
import DocumentsPage from "./components/documents";
import SpeakerBookingManagement from "./components/SpeakerBookingManagement";
import Sidebar from "@/components/Sidebar";
import { useUserRole } from "@/utils/roleUtils";

// Dynamic import for Navbar (same as Privacy Policy)
const Navbar = dynamic(() => import("@/components/Navbar"), {
  loading: () => (
    <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"></div>
    </div>
  ),
  ssr: false,
});

export default function BookingPage() {
  const router = useRouter();
  
  // Authentication state
  const { user, isAuthenticated } = useAuth();
  const { data: currentUserData } = useGetCurrentUserQuery();
  const { isLoading } = useAppSelector((state) => state.auth);
  const userRole = useUserRole();
  
  const isOrganizer = userRole === "organizer";
  const isSpeaker = userRole === "speaker";

  // Set default tab based on role
  const [activeTab, setActiveTab] = useState(
    isOrganizer ? "Speaker Management" : "Booking Management"
  );

  // Redirect to login if not authenticated (after loading completes)
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/signup/login");
    }
  }, [isLoading, isAuthenticated, router]);

  // STEP 1: Show professional loading screen while authentication is initializing
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex items-center justify-center">
        <div className="text-center">
          {/* Branded spinner */}
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-[#FF6B35]/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-[#FF6B35] rounded-full animate-spin"></div>
          </div>
          
          {/* Loading text */}
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Booking Management</h2>
          <p className="text-gray-600">Please wait while we prepare your workspace...</p>
        </div>
      </div>
    );
  }

  // STEP 2: If not authenticated, show brief loading before redirect (handled by useEffect)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-[#FF6B35]/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-[#FF6B35] rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  // Helper function to get profile image URL (same as Privacy Policy)
  const getProfileImageUrl = (profileImage: unknown) => {
    if (!profileImage) return null;

    // Handle string URLs
    if (typeof profileImage === "string") {
      if (profileImage.startsWith("http")) return profileImage;
      return `https://res.cloudinary.com/demo/image/fetch/${profileImage}`;
    }

    // Handle object with data and contentType (Buffer)
    if (
      typeof profileImage === "object" &&
      profileImage !== null &&
      "data" in profileImage &&
      "contentType" in profileImage
    ) {
      const profileImageObj = profileImage as {
        data: { toString: (encoding: string) => string };
        contentType: string;
      };
      const dataUrl = `data:${
        profileImageObj.contentType
      };base64,${profileImageObj.data.toString("base64")}`;
      return dataUrl;
    }

    // Handle object with url property
    if (
      typeof profileImage === "object" &&
      profileImage !== null &&
      "url" in profileImage
    ) {
      const profileImageObj = profileImage as { url: string };
      if (profileImageObj.url.startsWith("http")) return profileImageObj.url;
      return `https://res.cloudinary.com/demo/image/fetch/${profileImageObj.url}`;
    }

    return null;
  };

  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName);
  };

  const renderContent = () => {
    // Organizer view
    if (isOrganizer) {
      switch (activeTab) {
        case "Speaker Database":
          return (
            <div className="min-h-screen bg-[#fffbf5] ">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <div className="ml-64 pt-20">
                <div className="p-6">
                  <div className="bg-[#FF6B35]/50 px-6 py-4 rounded-md mb-6">
                    <h1 className="text-2xl font-bold text-black mb-2">
                      Speaker Management
                    </h1>
                    <p className="text-white">
                      Browse and discover speakers from our database
                    </p>
                  </div>
                  <div className="bg-gray-50 p-1 rounded-lg mb-6 flex">
                    <button
                      onClick={() => handleTabClick("Speaker Database")}
                      className="flex-1 text-white bg-[#FF6B35] py-3 px-4 rounded-md font-medium"
                    >
                      Speaker Database
                    </button>
                    <button
                      onClick={() => handleTabClick("Speaker Management")}
                      className="flex-1 text-gray-600 bg-[#FF6B35]/10 hover:text-[#FF6B35] py-3 px-4 rounded-md font-medium"
                    >
                      Speaker Management
                    </button>
                    <button
                      onClick={() => handleTabClick("Documents")}
                      className="flex-1 text-gray-600 bg-[#FF6B35]/10 hover:text-[#FF6B35] py-3 px-4 rounded-md text-center font-medium"
                    >
                      Documents
                    </button>
                  </div>
                  <SpeakerDatabasePage />
                </div>
              </div>
            </div>
          );
        case "Speaker Management":
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <SpeakerManagementPage
                onTabChange={handleTabClick}
                activeTab={activeTab}
              />
            </div>
          );
        case "Documents":
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <DocumentsPage onTabChange={handleTabClick} />
            </div>
          );
        default:
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <SpeakerManagementPage
                onTabChange={handleTabClick}
                activeTab={activeTab}
              />
            </div>
          );
      }
    }

    // Speaker view
    if (isSpeaker) {
      switch (activeTab) {
        case "Booking Management":
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <SpeakerBookingManagement
                onTabChange={handleTabClick}
                activeTab={activeTab}
              />
            </div>
          );
        case "Documents":
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <DocumentsPage onTabChange={handleTabClick} />
            </div>
          );
        default:
          return (
            <div className="min-h-screen bg-[#fffbf5]">
              <Suspense
                fallback={
                  <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
              <Sidebar />
              <SpeakerBookingManagement
                onTabChange={handleTabClick}
                activeTab={activeTab}
              />
            </div>
          );
      }
    }

    // STEP 3: Default fallback for wrong roles (participants or other roles)
    return (
      <div className="min-h-screen bg-[#fffbf5]">
        <Suspense
          fallback={
            <div className="h-16 bg-[#fffbf5] border-b border-gray-200 flex items-center justify-center">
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
        <Sidebar />
        <div className="ml-64 pt-20">
          <div className="p-8">
            <div className="max-w-md mx-auto text-center">
              {/* Access Denied Icon */}
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <svg 
                    className="w-10 h-10 text-red-600" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                    />
                  </svg>
                </div>
              </div>
              
              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                Access Restricted
              </h1>
              <p className="text-gray-600 mb-6">
                This page is only accessible to organizers and speakers.
              </p>
              
              {/* Action buttons */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => router.push("/home")}
                  className="px-6 py-2.5 bg-[#FF6B35] text-white rounded-lg font-medium hover:bg-[#E55A2B] transition-colors"
                >
                  Go to Home
                </button>
                <button
                  onClick={() => router.back()}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return renderContent();
}
