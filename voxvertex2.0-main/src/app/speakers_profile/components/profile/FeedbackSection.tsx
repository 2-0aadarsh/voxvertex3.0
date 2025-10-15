import React from 'react';
import { Star, MessageCircle, Calendar } from 'lucide-react';
import { Feedback } from '@/store/types';

interface FeedbackSectionProps {
  feedbacks?: Feedback[];
  isLoading?: boolean;
  error?: unknown;
}

const FeedbackSection: React.FC<FeedbackSectionProps> = ({ 
  feedbacks = [], 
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

  // Render stars for rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Feedback & Reviews</h2>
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
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Feedback & Reviews</h2>
          <div className="text-center py-8">
            <p className="text-red-600 mb-2">Failed to load feedback</p>
            <p className="text-sm text-gray-500">Please try again later</p>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!feedbacks || feedbacks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-5 text-gray-900">Feedback & Reviews</h2>
          <div className="text-center py-8">
            <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No feedback or reviews available yet</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-5 text-gray-900">Feedback & Reviews</h2>
        
        <div className="space-y-4">
          {feedbacks.map((feedback) => (
            <div 
              key={feedback._id} 
              className="relative p-5 rounded-lg"
              style={{ backgroundColor: '#FFE2D8' }}
            >
              <div 
                className="absolute top-5 right-5 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
                style={{ backgroundColor: '#FF6B35', color: 'white' }}
              >
                <Calendar className="h-3 w-3" />
                <span>{formatDate(feedback.createdAt)}</span>
              </div>
              
              <div className="flex items-start space-x-3 mb-3">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">
                    {feedback.reviewerName || 'Anonymous'}
                  </h3>
                  {feedback.reviewerTitle && (
                    <p className="text-xs font-medium mb-2" style={{ color: '#FF6B35' }}>
                      {feedback.reviewerTitle}
                    </p>
                  )}
                </div>
                {feedback.rating && (
                  <div className="flex items-center space-x-1">
                    {renderStars(feedback.rating)}
                    <span className="text-xs text-gray-600 ml-1">
                      ({feedback.rating}/5)
                    </span>
                  </div>
                )}
              </div>
              
              {feedback.comment && (
                <p className="text-xs text-gray-600 leading-relaxed pr-24 mb-2">
                  "{feedback.comment}"
                </p>
              )}
              
              {feedback.eventName && (
                <div className="flex items-center space-x-1 pr-24">
                  <span className="text-xs px-2 py-1 bg-white/50 rounded-md text-gray-700">
                    Event: {feedback.eventName}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedbackSection;