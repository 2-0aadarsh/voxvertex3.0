import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface FormData {
  eventName: string;
  eventType: string;
  location: string;
  attendees: number;
  description?: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  offerAmount: number;
  currency?: string;
  specialRequests?: string;
  topics?: string[];
}

// Availability data structure from API
interface AvailabilityData {
  dates: string[];
  eventTypes: {
    category: string;
    events: {
      name: string;
      price: number;
      currency: string;
    }[];
  }[];
  modes: string[];
  timeSlots: any[];
}

interface Step1Props {
  isVisible: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious?: () => void;
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  selectedDate?: string;
  availability?: AvailabilityData;
}

const Step1: React.FC<Step1Props> = ({ 
  isVisible, 
  onClose, 
  onNext, 
  onPrevious, 
  formData, 
  updateFormData, 
  selectedDate, 
  availability 
}) => {
  const [eventName, setEventName] = useState('');
  const [eventType, setEventType] = useState('');
  const [location, setLocation] = useState('');
  const [expectedAttendees, setExpectedAttendees] = useState('');

  // Sync with formData when component mounts or when editing
  useEffect(() => {
    if (formData.eventName) setEventName(formData.eventName);
    if (formData.eventType) setEventType(formData.eventType);
    if (formData.location) setLocation(formData.location);
    if (formData.attendees) setExpectedAttendees(formData.attendees.toString());
  }, [formData]);

  // Get dynamic event types from availability data
  // Since event types are available for all dates, we return all event types
  // In a more granular system, you could filter by date if needed
  const getAvailableEventTypes = () => {
    if (!availability?.eventTypes || availability.eventTypes.length === 0) {
      // Fallback to hardcoded event types if no availability data
      return [
        { name: 'Keynote Speaker', description: 'Main presentation at your event', price: 0, currency: 'USD' },
        { name: 'Workshop', description: 'Interactive workshop or masterclass', price: 0, currency: 'USD' },
        { name: 'Panel Discussion', description: 'Participate in a panel discussion', price: 0, currency: 'USD' },
        { name: 'Breakout Session', description: 'Focused session on specific topic', price: 0, currency: 'USD' },
        { name: 'Consultation', description: 'Private consultation or advisory session', price: 0, currency: 'USD' },
        { name: 'Mentorship', description: 'Ongoing mentorship arrangement', price: 0, currency: 'USD' }
      ];
    }

    // Flatten all event types from all categories
    const allEventTypes: { name: string; description?: string; price: number; currency: string }[] = [];
    availability.eventTypes.forEach(category => {
      category.events.forEach(event => {
        allEventTypes.push({
          name: event.name,
          description: `${category.category}`,
          price: event.price,
          currency: event.currency
        });
      });
    });

    return allEventTypes;
  };

  const availableEventTypes = getAvailableEventTypes();

  const handleNext = () => {
    // Validation
    if (!eventName.trim()) {
      alert('Please enter an event name');
      return;
    }
    if (!eventType) {
      alert('Please select an event type');
      return;
    }
    if (!location.trim()) {
      alert('Please enter a location');
      return;
    }

    // Convert expected attendees to number for storage
    let attendeesNum = 0;
    if (expectedAttendees) {
      if (expectedAttendees.includes('-')) {
        attendeesNum = parseInt(expectedAttendees.split('-')[1]);
      } else if (expectedAttendees.includes('+')) {
        attendeesNum = parseInt(expectedAttendees.replace('+', ''));
      } else {
        attendeesNum = parseInt(expectedAttendees);
      }
    }

    // Save data to parent state
    updateFormData({
      eventName,
      eventType,
      location,
      attendees: attendeesNum
    });

    // Move to next step
    onNext();
  };

  const handlePrevious = () => {
    // Convert expected attendees to number for storage
    let attendeesNum = 0;
    if (expectedAttendees) {
      if (expectedAttendees.includes('-')) {
        attendeesNum = parseInt(expectedAttendees.split('-')[1]);
      } else if (expectedAttendees.includes('+')) {
        attendeesNum = parseInt(expectedAttendees.replace('+', ''));
      } else {
        attendeesNum = parseInt(expectedAttendees);
      }
    }

    // Save data before going back
    updateFormData({
      eventName,
      eventType,
      location,
      attendees: attendeesNum
    });

    if (onPrevious) {
      onPrevious();
    }
  };

  const handleEventTypeSelect = (type: string) => {
    setEventType(type);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-[#FF6B35]/10 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border border-[#FF6B35] rounded-lg shadow-xl max-w-4xl w-full max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-center p-6 relative">
          <h2 className="text-xl font-semibold text-[#FF6B35]">Book Speaker</h2>
          <button
            onClick={onClose}
            className="absolute right-6 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar - Updated for new step order */}
        <div className="px-6 py-6">
          <div className="flex justify-center">
            <div className="flex items-center">
              {/* Step 1 - Date & Time (completed) */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-[#FF6B35] text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <span className="mt-2 text-sm font-medium text-gray-900 text-center whitespace-nowrap">Date & Time</span>
              </div>
              
              {/* Line 1 - Orange since step 1 is completed */}
              <div className="w-16 h-px bg-[#FF6B35] mx-4"></div>
              
              {/* Step 2 - Event Details (current) */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-[#FF6B35] text-white rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <span className="mt-2 text-sm font-medium text-gray-900 text-center whitespace-nowrap">Event Details</span>
              </div>
              
              {/* Line 2 - Gray since step 3 is not reached */}
              <div className="w-16 h-px bg-gray-300 mx-4"></div>
              
              {/* Step 3 - Inactive */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <span className="mt-2 text-sm text-gray-500 text-center whitespace-nowrap">Compensation & Arrangements</span>
              </div>
              
              {/* Line 3 - Gray since step 4 is not reached */}
              <div className="w-16 h-px bg-gray-300 mx-4"></div>
              
              {/* Step 4 - Inactive */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <span className="mt-2 text-sm text-gray-500 text-center whitespace-nowrap">Review & Send</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Event Details</h3>
            <p className="text-gray-600 text-sm">Tell us about your event</p>
          </div>

          {/* Event Type Selection Badges - Dynamic from Database */}
          <div className="mb-8">
            

            <div className="grid grid-cols-2 gap-4">
              {availableEventTypes.map((eventTypeOption, index) => (
              <div 
                  key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    eventType === eventTypeOption.name 
                    ? 'border-[#FF6B35] bg-[#FF6B35]/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                  onClick={() => handleEventTypeSelect(eventTypeOption.name)}
                >
                  <div className="flex items-start">
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 mt-0.5 flex-shrink-0 ${
                      eventType === eventTypeOption.name 
                      ? 'border-[#FF6B35] bg-[#FF6B35]' 
                      : 'border-gray-300'
                  }`}>
                      {eventType === eventTypeOption.name && (
                      <div className="w-full h-full rounded-full bg-[#FF6B35]"></div>
                    )}
                  </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{eventTypeOption.name}</h4>
                      {eventTypeOption.description && (
                        <p className="text-xs text-gray-500 mt-0.5">{eventTypeOption.description}</p>
                      )}
                      {eventTypeOption.price > 0 && (
                        <p className="text-xs text-[#FF6B35] font-semibold mt-1">
                          {eventTypeOption.currency} {eventTypeOption.price.toLocaleString()}
                        </p>
                    )}
                  </div>
                  </div>
                </div>
              ))}
              </div>

            {availableEventTypes.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-500">No event types available for the selected date.</p>
                <p className="text-sm text-gray-400 mt-1">Please select a different date.</p>
              </div>
            )}
          </div>


          {/* Form Fields */}
          <div className="space-y-6">
            {/* Event Name */}
            <div className="relative">
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Enter event name"
                className="w-full px-3 py-1 pt-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-xs text-gray-900"
              />
              <label className="absolute left-3 top-[-6] text-xs font-medium text-[#FF6B35] bg-white">
                Event Name *
              </label>
            </div>

            {/* Location */}
            <div className="relative">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter event Location"
                className="w-full px-3 py-1 pt-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-xs text-gray-900"
              />
              <label className="absolute left-3 top-[-6] text-xs font-medium text-[#FF6B35] bg-white">
                Location *
              </label>
            </div>

            {/* Expected Attendees */}
            <div className="relative">
              <input
                type="number"
                value={expectedAttendees}
                onChange={(e) => setExpectedAttendees(e.target.value)}
                min="0"
                className="w-full px-3 py-1 pt-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-xs text-gray-900 bg-white"
              />
              <label className="absolute left-3 top-[-6px] text-xs font-medium text-[#FF6B35] bg-white px-1">
                Expected Attendees *
              </label>
            </div>
          </div>
        </div>

        {/* Footer - Now has Previous button since this is step 2 */}
        <div className="flex justify-center items-center gap-4 p-6 bg-gray-50 border-t border-gray-200">
          <button
            onClick={handlePrevious}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#FF6B35]/80 transition-colors font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step1;