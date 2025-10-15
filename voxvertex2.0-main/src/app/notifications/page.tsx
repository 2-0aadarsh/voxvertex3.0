'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LuArrowLeft, LuBell } from 'react-icons/lu';
import { useAuth } from '@/store/hooks';
import { useGetCurrentUserQuery } from '@/store/slices/authSlice';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'Postponement' | 'Cancellation' | 'Update' | 'Reminder' | 'Payment';
  priority: 'High' | 'Medium' | 'Low';
  responseRequired?: string;
  status: 'read' | 'unread';
  createdAt: string;
}

const NotificationsPage = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { data: currentUserData } = useGetCurrentUserQuery();
  
  // Get user role for role-specific notifications
  const userRole = user?.role || currentUserData?.user?.role;
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for demonstration - in real app, this would come from API
  const mockNotifications: Notification[] = [
    
  ];

  useEffect(() => {
    // Simulate API call
    const fetchNotifications = async () => {
      setIsLoading(true);
      
      // In real app, you would make an API call like:
      // const response = await fetch(`/api/notifications?role=${userRole}`);
      // const data = await response.json();
      
      // For now, using mock data
      setTimeout(() => {
        setNotifications(mockNotifications);
        setIsLoading(false);
      }, 1000);
    };

    if (isAuthenticated) {
      fetchNotifications();
    } else {
      router.push('/signup/login');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, userRole, router]);

  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      status: 'read' as const
    }));
    setNotifications(updatedNotifications);
  };

  const handleNotificationClick = (notificationId: string) => {
    // Mark notification as read when clicked
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, status: 'read' }
          : notification
      )
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Postponement':
        return 'bg-orange-100 text-orange-800';
      case 'Cancellation':
        return 'bg-red-100 text-red-800';
      case 'Payment':
        return 'bg-green-100 text-green-800';
      case 'Reminder':
        return 'bg-blue-100 text-blue-800';
      case 'Update':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleBasedBackRoute = () => {
    switch (userRole) {
      case 'organizer':
        return '/newuser';
      case 'speaker':
        return '/speakerUser';
      case 'participant':
        return '/participant';
      default:
        return '/home';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/30 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.push(getRoleBasedBackRoute())}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Go back"
          >
            <LuArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <LuBell className="w-6 h-6 text-orange-500" />
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          </div>
        </div>

        {/* Notifications Content */}
        <div className="space-y-6">
          {notifications.length > 0 ? (
            <>
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  onClick={() => handleNotificationClick(notification.id)}
                  className={`
                    bg-white rounded-lg border border-gray-200/60 p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow
                    ${notification.status === 'unread' ? 'relative border-l-4 border-l-orange-500' : ''}
                  `}
                >
                  {/* Title and Time */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {notification.title}
                    </h2>
                    <span className="text-sm text-gray-500 font-medium">
                      {notification.time}
                    </span>
                  </div>
                  
                  {/* Message */}
                  <div className="mb-4">
                    <p className="text-gray-700 leading-relaxed">
                      {notification.message}
                    </p>
                  </div>
                  
                  {/* Type and Priority - Styled as badges */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-md uppercase tracking-wide ${getTypeColor(notification.type)}`}>
                      {notification.type}
                    </span>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-md uppercase tracking-wide ${getPriorityColor(notification.priority)}`}>
                      {notification.priority}
                    </span>
                  </div>
                  
                  {/* Response Required */}
                  {notification.responseRequired && (
                    <div className="text-sm text-orange-600 pt-3 border-t border-gray-100 font-medium">
                      {notification.responseRequired}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mark All as Read Button */}
              {notifications.some(n => n.status === 'unread') && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <button 
                      className="
                        text-orange-600 font-medium text-sm hover:text-orange-800 
                        transition-colors duration-200 underline
                      "
                      onClick={handleMarkAllAsRead}
                      type="button"
                    >
                      Mark All as Read
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Empty State */
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LuBell className="w-8 h-8 text-gray-400" />
              </div>
              <div className="text-gray-400 text-lg font-medium mb-2">
                No notifications
              </div>
              <p className="text-gray-500">
                You're all caught up! Check back later for new notifications.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;

