"use client";

import { useState, useEffect, Suspense, memo } from "react";
import { BsGraphUpArrow } from "react-icons/bs";
import { CiStar } from "react-icons/ci";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { useAuth, useProfile } from "@/store/hooks";
import { useGetCurrentUserQuery } from "@/store/slices/authSlice";
import { useGetSpeakerBookingsQuery } from "@/store/api/speakerBookingsApi";
import { useGetDetailedSpeakerProfileQuery } from "@/store/slices/speakerProfileSlice";
import dynamic from "next/dynamic";

// Dynamic imports for AboutUser sub-components
const HeaderSection = dynamic(() => import("./HeaderSection"), {
  loading: () => (
    <div className="h-48 bg-[#FF6B35] animate-pulse rounded-t-lg"></div>
  ),
  ssr: false,
});

const InfoCard = dynamic(() => import("./InfoCard"), {
  loading: () => (
    <div className="h-24 bg-[#FFF1EB] animate-pulse rounded-xl"></div>
  ),
  ssr: false,
});

const ContactCard = dynamic(() => import("./ContactCard"), {
  loading: () => (
    <div className="h-16 bg-[#FFF1EB] animate-pulse rounded-xl"></div>
  ),
  ssr: false,
});

// Custom inline SVG as a React component
const EventIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 14 14"
    className={props.className}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
    >
      <path d="M9.5 3.5h4v4"></path>
      <path d="M13.5 3.5L7.85 9.15a.5.5 0 0 1-.7 0l-2.3-2.3a.5.5 0 0 0-.7 0L.5 10.5"></path>
    </g>
  </svg>
);

const AboutUser = memo(() => {
  // Get user data from Redux store
  const auth = useAuth();
  const profile = useProfile();
  const [isLoading, setIsLoading] = useState(true);

  // Get current user data using RTK Query
  const {
    data: currentUserData,
    isLoading: isUserLoading,
    error: userError,
    refetch: refetchUser,
  } = useGetCurrentUserQuery();

  // Get current user ID for API calls
  const currentUserId =
    currentUserData?.user?._id || auth.user?._id || auth.user?._doc?._id;

  // Fetch speaker bookings data for dynamic stats
  const {
    data: bookingsData,
    isLoading: isBookingsLoading,
    error: bookingsError,
  } = useGetSpeakerBookingsQuery(
    {},
    {
      skip: !currentUserId, // Skip if no user ID
    }
  );

  // Fetch detailed speaker profile data for availability and videos
  const {
    data: detailedProfileData,
    isLoading: isProfileLoading,
    error: profileError,
  } = useGetDetailedSpeakerProfileQuery(currentUserId || "", {
    skip: !currentUserId, // Skip if no user ID
  });

  // Default fallback data for speaker
  const defaultData = {
    name: "John Doe",
    role: "Event Speaker",
    description:
      "Experienced speaker with expertise in various domains. Passionate about sharing knowledge and inspiring audiences.",
    profilePic: null,
    domains: ["Public Speaking", "Leadership", "Communication"],
    stats: [
      { icon: EventIcon, value: "0", label: "Total Bookings" },
      { icon: EventIcon, value: "$ 0", label: "Revenue" },
      { icon: EventIcon, value: "0", label: "Total Videos" },
      { icon: EventIcon, value: "0", label: "Available Slots" },
    ],
    contacts: [
      { icon: FiPhone, label: "Contact Number", value: "Not provided" },
      { icon: FiMail, label: "Email Address", value: "Not provided" },
      { icon: FiMapPin, label: "Location", value: "Not provided" },
    ],
  };

  // Prepare user data with dynamic values from Redux store
  const [userData, setUserData] = useState(defaultData);

  // Calculate dynamic stats from API data
  const calculateDynamicStats = () => {
    // Calculate Total Bookings (confirmed bookings)
    const totalBookings = bookingsData?.data?.counts?.accepted || 0;

    // Calculate Total Videos (featured videos count)
    const totalVideos = detailedProfileData?.data?.featuredVideos?.length || 0;

    // Debug logging
    console.log("📊 Dynamic Stats Calculation:", {
      bookingsData: bookingsData?.data?.counts,
      totalBookings,
      featuredVideos: detailedProfileData?.data?.featuredVideos?.length,
      totalVideos,
      availability: detailedProfileData?.data?.availability,
    });

    // Calculate Available Slots
    let availableSlots = 0;
    if (detailedProfileData?.data?.availability?.dates) {
      const availableDates = detailedProfileData.data.availability.dates;
      const timeSlots = detailedProfileData.data.availability.timeSlots || [];
      const slotsPerDay = timeSlots.length || 1; // Default to 1 slot per day

      // Filter out past dates
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const futureDates = availableDates.filter((dateString) => {
        const date = new Date(dateString);
        date.setHours(0, 0, 0, 0);
        return date >= today;
      });

      // Calculate total available slots (future dates × slots per day)
      availableSlots = futureDates.length * slotsPerDay;

      // Subtract confirmed bookings on future dates
      if (bookingsData?.data?.bookings?.accepted) {
        const confirmedBookings = bookingsData.data.bookings.accepted;
        const confirmedOnFutureDates = confirmedBookings.filter((booking) => {
          if (!booking.eventDate) return false;
          const bookingDate = new Date(booking.eventDate);
          bookingDate.setHours(0, 0, 0, 0);
          return bookingDate >= today;
        });
        availableSlots = Math.max(
          0,
          availableSlots - confirmedOnFutureDates.length
        );
      }
    }

    return {
      totalBookings,
      totalVideos,
      availableSlots,
    };
  };

  useEffect(() => {
    const processUserData = () => {
      const user = currentUserData?.user || auth.user?._doc || auth.user;
      if (!user) {
        setIsLoading(true);
        return;
      }

      // Extract domains/expertise from user data
      const domains =
        user.areaOfExpertise ||
        (user.roleSpecificData?.activities || []).slice(0, 5) ||
        defaultData.domains;

      // Get dynamic stats
      const dynamicStats = calculateDynamicStats();

      // Prepare dynamic user data for speaker
      const dynamicUserData = {
        name:
          `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
          defaultData.name,
        role:
          user.professionalTitle ||
          (user.role === "speaker" ? "Professional Speaker" : user.role) ||
          defaultData.role,
        description: user.bio || defaultData.description,
        profilePic: user.profileImage || defaultData.profilePic,
        domains: domains,
        stats: [
          {
            icon: EventIcon,
            value: dynamicStats.totalBookings.toString(),
            label: "Total Bookings",
          },
          {
            icon: EventIcon,
            value: "$ 0", // Revenue - to be implemented later
            label: "Revenue",
          },
          {
            icon: EventIcon,
            value: dynamicStats.totalVideos.toString(),
            label: "Total Videos",
          },
          {
            icon: EventIcon,
            value: dynamicStats.availableSlots.toString(),
            label: "Available Slots",
          },
        ],
        contacts: [
          {
            icon: FiPhone,
            label: "Contact Number",
            value:
              user.mobileNo ||
              profile.profile?.contacts?.phone ||
              "Not provided",
          },
          {
            icon: FiMail,
            label: "Email Address",
            value:
              user.email || profile.profile?.contacts?.email || "Not provided",
          },
          {
            icon: FiMapPin,
            label: "Location",
            value:
              user.location ||
              profile.profile?.contacts?.address ||
              "Not provided",
          },
        ],
      };

      setUserData(dynamicUserData);
      setIsLoading(false);
    };

    processUserData();
  }, [
    currentUserData,
    auth.user,
    profile.profile,
    bookingsData,
    detailedProfileData,
  ]);

  // Show error state
  if (userError || bookingsError || profileError) {
    return (
      <div className="w-full max-w-[1154px] h-auto bg-[#FFFDFB] shadow-md rounded-lg mx-auto p-8 text-center">
        <p className="text-red-500 mb-4">
          Failed to load user data
          {bookingsError && " (bookings)"}
          {profileError && " (profile)"}
        </p>
        <button
          onClick={() => refetchUser()}
          className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Show loading state
  if (
    isLoading ||
    isUserLoading ||
    isBookingsLoading ||
    isProfileLoading ||
    !userData
  ) {
    return (
      <div className="w-full max-w-[1154px] h-auto bg-[#FFFDFB] shadow-md rounded-lg mx-auto p-4 animate-pulse">
        <div className="h-40 bg-gray-200 rounded mb-4"></div>
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-16 bg-gray-200 rounded"></div>
          <div className="h-16 bg-gray-200 rounded"></div>
          <div className="h-16 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1154px] h-auto bg-[#FFFDFB] shadow-md rounded-lg mx-auto">
      <Suspense
        fallback={
          <div className="h-48 bg-[#FF6B35] animate-pulse rounded-t-lg"></div>
        }
      >
        <HeaderSection
          name={userData.name}
          role={userData.role}
          description={userData.description}
          domains={userData.domains}
          profilePic={userData.profilePic}
        />
      </Suspense>

      {/* Info Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-4 lg:p-8">
        {userData.stats.map((stat, idx) => (
          <Suspense
            key={idx}
            fallback={
              <div className="h-24 bg-[#FFF1EB] animate-pulse rounded-xl"></div>
            }
          >
            <InfoCard {...stat} />
          </Suspense>
        ))}
      </div>

      {/* Contact Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-4 lg:px-6 pb-6">
        {userData.contacts.map((contact, idx) => (
          <Suspense
            key={idx}
            fallback={
              <div className="h-16 bg-[#FFF1EB] animate-pulse rounded-xl"></div>
            }
          >
            <ContactCard {...contact} />
          </Suspense>
        ))}
      </div>
    </div>
  );
});

AboutUser.displayName = "AboutUser";

export default AboutUser;
