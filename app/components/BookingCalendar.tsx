
'use client';

import { useState, useMemo } from 'react';

interface BookingCalendarProps {
  onTimeSelect: (date: string, time: string) => void;
}

export function BookingCalendar({ onTimeSelect }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  
  // Generate next 7 days
  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const dateString = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNumber = date.getDate();
      const monthName = date.toLocaleDateString('en-US', { month: 'short' });
      
      dates.push({
        date: dateString,
        dayName,
        dayNumber,
        monthName,
        isToday: i === 0
      });
    }
    
    return dates;
  }, []);

  // Available time slots
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  // Mock booked slots
  const bookedSlots = useMemo(() => {
    const slots = new Set();
    // Add some random booked slots
    slots.add(`${availableDates[0]?.date}-10:00`);
    slots.add(`${availableDates[1]?.date}-14:30`);
    slots.add(`${availableDates[2]?.date}-09:30`);
    return slots;
  }, [availableDates]);

  const handleTimeSlotClick = (time: string) => {
    if (selectedDate && !bookedSlots.has(`${selectedDate}-${time}`)) {
      onTimeSelect(selectedDate, time);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Book an Appointment</h2>
        <p className="text-gray-600">Select a date and time slot to schedule your appointment</p>
      </div>

      {/* Date Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Date</h3>
        <div className="grid grid-cols-7 gap-2">
          {availableDates.map((dateInfo) => (
            <button
              key={dateInfo.date}
              onClick={() => setSelectedDate(dateInfo.date)}
              className={`p-3 text-center rounded-lg border transition-all duration-200 ${
                selectedDate === dateInfo.date
                  ? 'bg-primary text-white border-primary'
                  : 'border-gray-300 hover:border-primary hover:bg-blue-50'
              } ${dateInfo.isToday ? 'ring-2 ring-blue-200' : ''}`}
            >
              <div className="text-xs font-medium">{dateInfo.dayName}</div>
              <div className="text-lg font-bold">{dateInfo.dayNumber}</div>
              <div className="text-xs">{dateInfo.monthName}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Available Times for {new Date(selectedDate).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {timeSlots.map((time) => {
              const isBooked = bookedSlots.has(`${selectedDate}-${time}`);
              return (
                <button
                  key={time}
                  onClick={() => handleTimeSlotClick(time)}
                  disabled={isBooked}
                  className={`time-slot ${isBooked ? 'booked' : ''}`}
                >
                  {time}
                  {isBooked && <div className="text-xs mt-1">Booked</div>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!selectedDate && (
        <div className="text-center py-8">
          <div className="text-gray-400 text-lg mb-2">📅</div>
          <p className="text-gray-500">Please select a date to view available time slots</p>
        </div>
      )}
    </div>
  );
}
