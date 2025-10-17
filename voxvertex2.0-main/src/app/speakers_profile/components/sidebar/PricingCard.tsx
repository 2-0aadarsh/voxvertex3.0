import React from "react";

interface EventType {
  name: string;
  price: number;
  currency: string;
}

interface EventCategory {
  category: string;
  events: EventType[];
}

interface PricingCardProps {
  eventTypes?: EventCategory[];
  selectedDate?: Date | null;
  isLoading?: boolean;
  error?: unknown;
  onClose?: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({
  eventTypes = [],
  selectedDate,
  isLoading = false,
  error,
  onClose,
}) => {
  // Format currency
  const formatCurrency = (amount: number, currency: string) => {
    if (currency === "INR") {
      return `₹${amount.toLocaleString()}`;
    } else if (currency === "USD") {
      return `₹${amount.toLocaleString()}`;
    } else {
      return `${amount.toLocaleString()} ${currency}`;
    }
  };

  // Format date for display
  const formatSelectedDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <div
          className="p-4 text-white font-semibold"
          style={{ backgroundColor: "#FF6B35" }}
        >
          Pricing
        </div>
        <div className="p-5">
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FF6B35]"></div>
            <span className="ml-3 text-gray-600 text-sm">
              Loading pricing...
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <div
          className="p-4 text-white font-semibold"
          style={{ backgroundColor: "#FF6B35" }}
        >
          Pricing
        </div>
        <div className="p-5">
          <div className="text-center py-8">
            <p className="text-red-600 mb-2">Failed to load pricing</p>
            <p className="text-sm text-gray-500">Please try again later</p>
          </div>
        </div>
      </div>
    );
  }

  // No data state
  if (!eventTypes || eventTypes.length === 0) {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <div
          className="p-4 text-white font-semibold"
          style={{ backgroundColor: "#FF6B35" }}
        >
          Pricing
        </div>
        <div className="p-5">
          <div className="text-center py-8">
            <p className="text-gray-500">No pricing information available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div
        className="p-4 text-white font-semibold flex justify-between items-start"
        style={{ backgroundColor: "#FF6B35" }}
      >
        <div>
          Pricing
          {selectedDate && (
            <div className="text-xs font-normal opacity-90 mt-1">
              for {formatSelectedDate(selectedDate)}
            </div>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors p-1"
            title="Close pricing"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="space-y-4">
          {eventTypes.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              {/* Category Header */}
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">
                  {category.category}
                </h4>
              </div>

              {/* Events in this category */}
              <div className="space-y-2">
                {category.events.map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className={`flex justify-between items-center py-2 px-3 rounded-lg transition-colors hover:bg-gray-50 ${
                      eventIndex === category.events.length - 1 &&
                      categoryIndex === eventTypes.length - 1
                        ? ""
                        : "border-b border-gray-100"
                    }`}
                  >
                    <div className="flex-1">
                      <span className="text-sm text-gray-900 font-medium">
                        {event.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-gray-900">
                        {formatCurrency(event.price, event.currency)}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {event.currency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add spacing between categories */}
              {categoryIndex < eventTypes.length - 1 && (
                <div className="mt-4 pt-2 border-t border-gray-100"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-start space-x-2">
            <div className="w-1 h-1 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Prices are for the selected date and may vary based on event
              requirements, travel, and duration. Contact the speaker for custom
              pricing options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
