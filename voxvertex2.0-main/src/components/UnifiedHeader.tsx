"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  User,
  BarChart3,
  MessageSquare,
  Calendar,
  FileText,
  CreditCard,
  AlertTriangle,
  HelpCircle,
  Settings,
  Filter,
  ChevronDown,
} from "lucide-react";
import { IoIosArrowDown } from "react-icons/io";
import { LuBell } from "react-icons/lu";
import Logo from "./Logo";
import { useAuth } from "@/store/hooks";
import { useGetCurrentUserQuery } from "@/store/slices/authSlice";

interface UnifiedHeaderProps {
  variant?: 'public' | 'authenticated' | 'auto';
  user?: any;
  currentUserData?: any;
  activeTab?: string;
  onTabClick?: (tab: string) => void;
  className?: string;
  showSearch?: boolean;
  showNotifications?: boolean;
  showProfile?: boolean;
  forceHomepageStyle?: boolean;
  getProfileImageUrl?: (profileImage: any) => string | null;
}

const UnifiedHeader: React.FC<UnifiedHeaderProps> = ({
  variant = 'auto',
  user,
  currentUserData,
  activeTab,
  onTabClick,
  className = "",
  showSearch = true,
  showNotifications = true,
  showProfile = true,
  forceHomepageStyle = false,
  getProfileImageUrl,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { logout } = useAuth();
  const { data: currentUserDataFromQuery } = useGetCurrentUserQuery();
  
  // Use props or query data
  const finalUser = user || currentUserData?.user;
  const finalCurrentUserData = currentUserData || currentUserDataFromQuery;
  
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Auto-detect variant based on authentication and pathname
  const getDetectedVariant = () => {
    if (variant !== 'auto') return variant;
    
    const isAuthenticated = !!(finalUser || finalCurrentUserData?.user);
    const isAuthenticatedPage = pathname?.startsWith('/newuser') || 
                               pathname?.startsWith('/speakerUser') || 
                               pathname?.startsWith('/participant') ||
                               pathname?.startsWith('/booking') ||
                               pathname?.startsWith('/messages') ||
                               pathname?.startsWith('/dispute') ||
                               pathname?.startsWith('/settings') ||
                               pathname?.startsWith('/support') ||
                               pathname?.startsWith('/notifications') ||
                               pathname?.startsWith('/payments') ||
                               pathname?.startsWith('/events_page') ||
                               pathname?.startsWith('/events_management') ||
                               pathname?.startsWith('/events_view');
    
    return isAuthenticated && isAuthenticatedPage ? 'authenticated' : 'public';
  };

  const detectedVariant = getDetectedVariant();
  const isAuthenticated = !!(finalUser || finalCurrentUserData?.user);

  // Navigation items for logged-in users
  const navigationItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "events", label: "Events", icon: FileText },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "dispute", label: "Dispute", icon: AlertTriangle },
    { id: "support", label: "Support", icon: HelpCircle },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Helper function to get profile image
  const getProfileImage = (profileImage: any) => {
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
      const dataUrl = `data:${profileImage.contentType};base64,${Buffer.from(
        profileImage.data
      ).toString("base64")}`;
      return dataUrl;
    }

    // Handle object with url property
    if (typeof profileImage === "object" && profileImage.url) {
      if (profileImage.url.startsWith("http")) return profileImage.url;
      return `https://res.cloudinary.com/demo/image/fetch/${profileImage.url}`;
    }

    return null;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/speakers?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Close dropdown when clicking outside
  const handleClickOutside = (e: React.MouseEvent) => {
    if (showProfileDropdown) {
      setShowProfileDropdown(false);
    }
  };

  // Handle logout functionality
  const handleLogout = async () => {
    try {
      console.log("🚪 Logging out user...");
      await logout();
      console.log("✅ Logout successful, redirecting to homepage...");
      router.push("/");
    } catch (error) {
      console.error("❌ Logout error:", error);
      router.push("/");
    }
  };

  // Helper function to get user initials
  const getUserInitials = () => {
    const firstName = finalUser?.firstName || finalCurrentUserData?.user?.firstName;
    const lastName = finalUser?.lastName || finalCurrentUserData?.user?.lastName;
    
    if (firstName && lastName) {
      return `${firstName} ${lastName}`
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return "User";
  };

  // Helper function to get full name
  const getFullName = () => {
    const firstName = finalUser?.firstName || finalCurrentUserData?.user?.firstName;
    const lastName = finalUser?.lastName || finalCurrentUserData?.user?.lastName;
    
    if (firstName && lastName) {
      return `${firstName} ${lastName}`;
    }
    return "User";
  };

  // Render authenticated header (ProfileHeader style)
  const renderAuthenticatedHeader = () => (
    <header className="fixed border-2 top-4 left-6 right-8 w-auto h-20 bg-[#FFFFFF] flex items-center justify-between text-[#000000] shadow-sm rounded-2xl z-50">
      {/* Logo Section */}
      <div className="flex items-center">
        <div onClick={() => router.push("/home")} className="cursor-pointer">
          <Logo />
        </div>
      </div>

      {/* Right Section - Notifications and Profile */}
      <div className="flex items-center gap-8">
        {/* Notification Bell */}
        {showNotifications && (
          <div
            className="relative cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            onClick={() => router.push("/notifications")}
          >
            <LuBell className="w-6 h-6 font-[800]" />
            {/* Show badge if notifications exist - you can add notification count logic here */}
          </div>
        )}
        
        {/* Profile Button */}
        {showProfile && (
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="w-40 h-10 cursor-pointer flex items-center justify-between"
            >
              {(() => {
                const profileImageUrl = getProfileImage(
                  finalUser?.profileImageUrl ||
                    finalCurrentUserData?.user?.profileImageUrl ||
                    finalUser?.profileImage ||
                    finalCurrentUserData?.user?.profileImage
                );
                return (
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                    {profileImageUrl ? (
                      <img
                        src={profileImageUrl}
                        alt="profile"
                        className="w-full h-full object-cover object-center"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                          if (nextElement) {
                            nextElement.style.display = "flex";
                          }
                        }}
                      />
                    ) : null}
                    <div
                      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm"
                      style={{
                        display: profileImageUrl ? "none" : "flex",
                      }}
                    >
                      {getUserInitials()}
                    </div>
                  </div>
                );
              })()}
              <h2 className="text-sm font-medium">{getFullName()}</h2>
              <IoIosArrowDown className="cursor-pointer w-4 h-4" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-200">
                {/* My Account Title */}
                <div className="px-4 py-2 border-b border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-900">My Account</h3>
                </div>
                
                {/* Profile Button */}
                <button
                  onClick={() => {
                    const userRole = finalUser?.role || finalCurrentUserData?.user?.role;
                    switch (userRole) {
                      case "speaker":
                        router.push("/speakerUser");
                        break;
                      case "organizer":
                        router.push("/newuser");
                        break;
                      case "participant":
                        router.push("/participant");
                        break;
                      default:
                        router.push("/newuser");
                    }
                    setShowProfileDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Profile
                </button>
                
                {/* Settings Button */}
                <button
                  onClick={() => {
                    router.push("/settings");
                    setShowProfileDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Settings
                </button>
                
                {/* Logout Button */}
                <button
                  onClick={() => {
                    handleLogout();
                    setShowProfileDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );

  // Render public header (Navbar style)
  const renderPublicHeader = () => (
    <header
      className={`bg-white h-20 flex items-center justify-center shadow-md ${className}`}
      onClick={handleClickOutside}
    >
      <div className="w-full px-4">
        <div className="flex items-center h-20">
          {/* Small Screen Layout: Hamburger, Logo, Login equidistant */}
          <div className="flex items-center justify-between w-full lg:hidden">
            {/* Hamburger Menu */}
            <button 
              onClick={() => setShowSidebar(true)}
              className="text-gray-900 hover:text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50 rounded-md p-1 flex-shrink-0"
              aria-label="Open mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Logo */}
            <div className="flex-1 flex justify-center items-center min-w-0">
              <Logo absolute={true} className="scale-50" />
            </div>

            {/* Login Button */}
            <div className="flex-shrink-0">
              {isAuthenticated && (finalUser || finalCurrentUserData?.user) ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="w-32 h-8 cursor-pointer flex items-center justify-between"
                  >
                    {(() => {
                      const profileImageUrl = getProfileImage(
                        finalUser?.profileImageUrl ||
                          finalCurrentUserData?.user?.profileImageUrl ||
                          finalUser?.profileImage ||
                          finalCurrentUserData?.user?.profileImage
                      );
                      return (
                        <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                          {profileImageUrl ? (
                            <img
                              src={profileImageUrl}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-xs font-bold text-gray-600">
                              {getUserInitials()}
                            </span>
                          )}
                        </div>
                      );
                    })()}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => (window.location.href = "/signup/login")}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-full font-medium text-xs transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          </div>

          {/* Large Screen Layout: Logo left, search, nav, login */}
          <div className="hidden lg:flex items-center justify-center w-full">
            {/* Logo - Left Corner */}
            <div className="flex-shrink-0">
              <Logo absolute={true} />
            </div>

            {/* Search Bar */}
            {showSearch && (
              <div className="flex-1 max-w-xl ml-28">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative flex items-center"
                >
                  <Search className="absolute left-3 top-0 bottom-0 m-auto text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search Speaker"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-10 py-2.5 border border-[#FF6B35]/70 rounded-full focus:ring-2 focus:ring-[#FF6B35] focus:border-[#FF6B35] focus:outline-none focus:ring-offset-0 text-sm bg-white"
                    style={{
                      boxShadow: "none",
                    }}
                    onFocus={(e) => {
                      e.target.style.boxShadow =
                        "0 0 0 2px rgba(255, 107, 53, 0.5)";
                      e.target.style.borderColor = "#FF6B35";
                    }}
                    onBlur={(e) => {
                      e.target.style.boxShadow = "none";
                      e.target.style.borderColor = "rgba(255, 107, 53, 0.7)";
                    }}
                  />
                </form>
              </div>
            )}

            {/* Navigation Links */}
            <nav className="flex items-center space-x-8 ml-auto">
              <button 
                onClick={() => router.push("/about")}
                className={`cursor-pointer hidden lg:flex font-medium text-[16px] transition-colors duration-200 hover:scale-105 ${
                  pathname === "/about" 
                    ? "text-[#FF6B35] border-b-2 border-[#FF6B35] pb-1" 
                    : "text-gray-900 hover:text-[#FF6B35]"
                }`}
              >
                About
              </button>
              <button 
                onClick={() => router.push("/speakers")}
                className={`cursor-pointer hidden lg:flex font-medium text-[16px] transition-colors duration-200 hover:scale-105 ${
                  pathname === "/speakers" 
                    ? "text-[#FF6B35] border-b-2 border-[#FF6B35] pb-1" 
                    : "text-gray-900 hover:text-[#FF6B35]"
                }`}
              >
                Speaker
              </button>
              <button 
                onClick={() => router.push("/events_dashboard")}
                className={`cursor-pointer hidden lg:flex font-medium text-[16px] transition-colors duration-200 hover:scale-105 ${
                  pathname === "/events_dashboard" 
                    ? "text-[#FF6B35] border-b-2 border-[#FF6B35] pb-1" 
                    : "text-gray-900 hover:text-[#FF6B35]"
                }`}
              >
                Events
              </button>
              
              {/* Conditional rendering based on authentication */}
              {isAuthenticated && (finalUser || finalCurrentUserData?.user) ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="w-40 h-10 cursor-pointer flex items-center justify-between"
                  >
                    {(() => {
                      const profileImageUrl = getProfileImage(
                        finalUser?.profileImageUrl ||
                          finalCurrentUserData?.user?.profileImageUrl ||
                          finalUser?.profileImage ||
                          finalCurrentUserData?.user?.profileImage
                      );
                      return (
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                          {profileImageUrl ? (
                            <img
                              src={profileImageUrl}
                              alt="profile"
                              className="w-full h-full object-cover object-center"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                                const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                                if (nextElement) {
                                  nextElement.style.display = "flex";
                                }
                              }}
                            />
                          ) : null}
                          <div
                            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm"
                            style={{
                              display: profileImageUrl ? "none" : "flex",
                            }}
                          >
                            {getUserInitials()}
                          </div>
                        </div>
                      );
                    })()}
                    <h2 className="text-sm font-medium">{getFullName()}</h2>
                    <IoIosArrowDown className="cursor-pointer w-4 h-4" />
                  </button>

                  {/* Profile Dropdown Menu */}
                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-200">
                      {/* My Account Title */}
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-900">My Account</h3>
                      </div>
                      
                      {/* Profile Button */}
                      <button
                        onClick={() => {
                          const userRole = finalUser?.role || finalCurrentUserData?.user?.role;
                          switch (userRole) {
                            case "speaker":
                              router.push("/speakerUser");
                              break;
                            case "organizer":
                              router.push("/newuser");
                              break;
                            case "participant":
                              router.push("/participant");
                              break;
                            default:
                              router.push("/newuser");
                          }
                          setShowProfileDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        Profile
                      </button>
                      
                      {/* Settings Button */}
                      <button
                        onClick={() => {
                          router.push("/settings");
                          setShowProfileDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        Settings
                      </button>
                      
                      {/* Logout Button */}
                      <button
                        onClick={() => {
                          handleLogout();
                          setShowProfileDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => (window.location.href = "/signup/login")}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-medium text-sm transition-colors"
                >
                  Login
                </button>
              )}
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 bg-opacity-50 transition-opacity duration-300 ${
          showSidebar ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setShowSidebar(false)}
      ></div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-52 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          showSidebar ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <Logo />
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {/* Show different navigation based on authentication status */}
          {isAuthenticated && (finalUser || finalCurrentUserData?.user) ? (
            // Logged-in navigation
            navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabClick?.(item.id);
                    setShowSidebar(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors ${
                    isActive
                      ? "bg-orange-50 text-orange-600 border-r-2 border-orange-500"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })
          ) : (
            // Logged-out navigation
            <>
              <button
                onClick={() => {
                  router.push("/about");
                  setShowSidebar(false);
                }}
                className="w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                <FileText className="w-5 h-5" />
                <span className="font-medium">About</span>
              </button>
              <button
                onClick={() => {
                  router.push("/speakers");
                  setShowSidebar(false);
                }}
                className="w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                <User className="w-5 h-5" />
                <span className="font-medium">Speaker</span>
              </button>
              <button
                onClick={() => {
                  router.push("/events_dashboard");
                  setShowSidebar(false);
                }}
                className="w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Events</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );

  // Return the appropriate header based on variant
  return detectedVariant === 'authenticated' ? renderAuthenticatedHeader() : renderPublicHeader();
};

export default UnifiedHeader;
