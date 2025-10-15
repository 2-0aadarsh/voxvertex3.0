import React from 'react';
import { Star, Calendar, MapPin, Users } from 'lucide-react';
import { SpeakingEngagement } from '../../types';

interface SpeakingSectionProps {
  speakingEngagements?: SpeakingEngagement[];
  isLoading?: boolean;
  error?: unknown;
}

const SpeakingSection: React.FC<SpeakingSectionProps> = ({ 
  speakingEngagements = [], 
  isLoading = false, 
  error 
}) => {
  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format attendee count
  const formatAttendees = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M Attendees`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K Attendees`;
    } else {
      return `${count} Attendees`;
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Speaking Engagements</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative p-5 rounded-lg bg-gray-100 animate-pulse">
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2 mb-3"></div>
                <div className="h-3 bg-gray-300 rounded w-full mb-1"></div>
                <div className="h-3 bg-gray-300 rounded w-5/6"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Speaking Engagements</h2>
          <div className="text-center py-8">
            <p className="text-red-600 mb-2">Failed to load speaking engagements</p>
            <p className="text-sm text-gray-500">Please try again later</p>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!speakingEngagements || speakingEngagements.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Speaking Engagements</h2>
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No speaking engagements available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-5 text-gray-900">Speaking Engagements</h2>
        
        <div className="space-y-4">
          {speakingEngagements.map((engagement) => (
            <div 
              key={engagement._id} 
              className="relative p-5 rounded-lg"
              style={{ backgroundColor: '#FFE2D8' }}
            >
              <div 
                className="absolute top-5 right-5 px-2 py-1 rounded-full text-xs font-medium text-white flex items-center space-x-1"
                style={{ backgroundColor: '#FF6B35' }}
              >
                <Star className="h-3 w-3" />
                <span>{engagement.rating || 'N/A'}</span>
              </div>
              
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{engagement.eventName}</h3>
              <p className="text-xs font-medium mb-3" style={{ color: '#FF6B35' }}>
                {engagement.topic || engagement.description}
              </p>
              
              <div className="flex items-center space-x-4 text-xs text-gray-600">
                <span className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(engagement.date)}</span>
                </span>
                {engagement.location && (
                <span className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{engagement.location}</span>
                </span>
                )}
                {engagement.attendees && (
                <span className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                    <span>{formatAttendees(engagement.attendees)}</span>
                </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeakingSection;