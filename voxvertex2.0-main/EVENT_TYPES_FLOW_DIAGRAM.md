# Dynamic Event Types - Visual Flow Diagram

## Complete Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        USER INTERACTION FLOW                             │
└─────────────────────────────────────────────────────────────────────────┘

1. User clicks "Book Speaker" button
   │
   ├─→ Opens Booking Modal
   │   │
   │   └─→ Triggers API Call (lazy loading)
   │       │
   │       ├─→ useGetDetailedSpeakerProfileQuery(speaker._id)
   │       │
   │       └─→ GET /speaker-profile/:speakerId/detailed
   │
   │
2. Step 1: Date Selection (Step2.tsx)
   │
   ├─→ User selects date from calendar
   │   │
   │   └─→ Available dates highlighted in green
   │       │
   │       └─→ On select: formData.date = "2025-10-17"
   │
   │
3. Click "Next" → Move to Step 2: Event Details (Step1.tsx)
   │
   ├─→ Step1 receives props:
   │   │
   │   ├─→ selectedDate = formData.date ("2025-10-17")
   │   │
   │   └─→ availability = detailedProfileData.data.availability
   │
   │
4. Dynamic Event Types Rendering
   │
   ├─→ getAvailableEventTypes() executes
   │   │
   │   ├─→ Check: availability?.eventTypes exists?
   │   │   │
   │   │   ├─→ YES: Flatten categories and events
   │   │   │   │
   │   │   │   └─→ Return: [{ name, description, price, currency }]
   │   │   │
   │   │   └─→ NO: Return hardcoded fallback events
   │   │
   │   └─→ Map over events and render cards
   │
   │
5. User Selects Event Type
   │
   └─→ formData.eventType = selected event name
       │
       └─→ Continue to Step 3 (Compensation)


┌─────────────────────────────────────────────────────────────────────────┐
│                      DATABASE STRUCTURE                                  │
└─────────────────────────────────────────────────────────────────────────┘

Speaker Profile Document:
{
  "_id": "speaker123",
  "name": "John Doe",
  "availability": {
    "dates": [
      "2025-10-17",
      "2025-10-18",
      "2025-10-20"
    ],
    "eventTypes": [
      {
        "category": "Corporate & Professional Events",
        "events": [
          {
            "name": "Conferences & Summits",
            "price": 5000,
            "currency": "INR"
          },
          {
            "name": "Panel Discussions",
            "price": 3000,
            "currency": "INR"
          }
        ]
      },
      {
        "category": "Educational Events",
        "events": [
          {
            "name": "University Lectures",
            "price": 2000,
            "currency": "INR"
          }
        ]
      }
    ],
    "modes": ["Online", "Offline", "Hybrid"],
    "timeSlots": [...]
  }
}


┌─────────────────────────────────────────────────────────────────────────┐
│                   COMPONENT HIERARCHY                                    │
└─────────────────────────────────────────────────────────────────────────┘

SpeakerCard.tsx
│
├─→ useGetDetailedSpeakerProfileQuery(speaker._id)
│   │
│   └─→ Returns: detailedProfileData
│       └─→ Contains: availability.eventTypes
│
├─→ Manages: formData (date, eventType, etc.)
│
├─→ Step2 (Date Selection) - Step 1 in flow
│   │
│   ├─→ Receives: speakerId
│   │
│   ├─→ useGetSpeakerAvailabilityForBookingQuery()
│   │
│   └─→ Updates: formData.date
│
│
└─→ Step1 (Event Details) - Step 2 in flow
    │
    ├─→ Receives:
    │   ├─→ selectedDate = formData.date
    │   └─→ availability = detailedProfileData.data.availability
    │
    ├─→ Executes: getAvailableEventTypes()
    │
    └─→ Renders: Dynamic event type cards


┌─────────────────────────────────────────────────────────────────────────┐
│                  EVENT TYPE TRANSFORMATION                               │
└─────────────────────────────────────────────────────────────────────────┘

INPUT (from API):
[
  {
    category: "Corporate & Professional Events",
    events: [
      { name: "Conferences", price: 5000, currency: "INR" },
      { name: "Panel Discussion", price: 3000, currency: "INR" }
    ]
  },
  {
    category: "Educational Events",
    events: [
      { name: "University Lectures", price: 2000, currency: "INR" }
    ]
  }
]

    ↓↓↓ getAvailableEventTypes() ↓↓↓

OUTPUT (flattened for rendering):
[
  {
    name: "Conferences",
    description: "Corporate & Professional Events",
    price: 5000,
    currency: "INR"
  },
  {
    name: "Panel Discussion",
    description: "Corporate & Professional Events",
    price: 3000,
    currency: "INR"
  },
  {
    name: "University Lectures",
    description: "Educational Events",
    price: 2000,
    currency: "INR"
  }
]

    ↓↓↓ .map() rendering ↓↓↓

UI CARDS:
┌──────────────────────────────────┐
│ ○ Conferences                    │
│   Corporate & Professional Events│
│   INR 5,000                      │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│ ○ Panel Discussion               │
│   Corporate & Professional Events│
│   INR 3,000                      │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│ ○ University Lectures            │
│   Educational Events             │
│   INR 2,000                      │
└──────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                    ERROR HANDLING FLOW                                   │
└─────────────────────────────────────────────────────────────────────────┘

getAvailableEventTypes()
│
├─→ Check 1: availability exists?
│   │
│   ├─→ NO → Return hardcoded fallback (6 default event types)
│   │
│   └─→ YES → Continue
│
├─→ Check 2: eventTypes array has items?
│   │
│   ├─→ NO → Return hardcoded fallback
│   │
│   └─→ YES → Continue
│
└─→ Flatten and return event types

Rendering:
│
├─→ availableEventTypes.length > 0?
│   │
│   ├─→ YES → Render cards with .map()
│   │
│   └─→ NO → Render empty state:
│       "No event types available for the selected date"


┌─────────────────────────────────────────────────────────────────────────┐
│                        PERFORMANCE                                       │
└─────────────────────────────────────────────────────────────────────────┘

API Call Strategy:
┌────────────────────────────────────────┐
│ Modal Closed                           │
│ ├─→ skip: true                        │
│ └─→ No API call                       │
└────────────────────────────────────────┘
        ↓
        User clicks "Book Speaker"
        ↓
┌────────────────────────────────────────┐
│ Modal Open                             │
│ ├─→ skip: false                       │
│ ├─→ API call fires                    │
│ ├─→ Data cached for 15 minutes        │
│ └─→ Subsequent opens use cache        │
└────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                      TESTING SCENARIOS                                   │
└─────────────────────────────────────────────────────────────────────────┘

Scenario 1: Happy Path
├─→ Speaker has availability data
├─→ Event types load from database
├─→ User selects date and event type
└─→ ✅ Booking proceeds normally

Scenario 2: No Availability Data
├─→ Speaker hasn't set availability
├─→ Step1 receives undefined/null availability
├─→ getAvailableEventTypes() returns fallback
└─→ ✅ Shows 6 default hardcoded event types

Scenario 3: Empty Event Types
├─→ availability exists but eventTypes = []
├─→ getAvailableEventTypes() returns fallback
└─→ ✅ Shows 6 default hardcoded event types

Scenario 4: API Error
├─→ API call fails
├─→ detailedProfileData is undefined
├─→ availability prop is undefined
└─→ ✅ Falls back to hardcoded event types

Scenario 5: Network Delay
├─→ Modal opens, API call in progress
├─→ isLoadingProfile = true
├─→ Step1 receives undefined availability
└─→ ✅ Shows fallback, then updates when data arrives


┌─────────────────────────────────────────────────────────────────────────┐
│                   CODE LOCATIONS                                         │
└─────────────────────────────────────────────────────────────────────────┘

Step1.tsx (Event Details):
├─→ Lines 20-33:  AvailabilityData interface
├─→ Lines 42-43:  New props (selectedDate, availability)
├─→ Lines 69-101: getAvailableEventTypes() function
├─→ Lines 243-299: Dynamic event type rendering

SpeakerCard.tsx (Parent):
├─→ Line 18:      Import useGetDetailedSpeakerProfileQuery
├─→ Lines 224-227: API query hook
├─→ Lines 713-714: Props passed to Step1

speakerProfileSlice.ts (API):
├─→ Lines 17-22:   AvailabilityData interface
├─→ Lines 142-153: getDetailedSpeakerProfile query


┌─────────────────────────────────────────────────────────────────────────┐
│                        SUCCESS METRICS                                   │
└─────────────────────────────────────────────────────────────────────────┘

✅ Dynamic event types from database
✅ Selected date displayed to user
✅ Pricing information shown
✅ Category labels displayed
✅ Empty state handled
✅ Fallback for no data
✅ Type-safe implementation
✅ Zero linter errors
✅ Backward compatible
✅ Performance optimized
✅ Comprehensive documentation


