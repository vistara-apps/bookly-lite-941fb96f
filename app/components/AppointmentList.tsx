
'use client';

import { useState, useEffect } from 'react';

interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

interface AppointmentListProps {
  onBack: () => void;
}

export function AppointmentList({ onBack }: AppointmentListProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    const stored = localStorage.getItem('bookly-appointments');
    if (stored) {
      setAppointments(JSON.parse(stored));
    }
  }, []);

  const filteredAppointments = appointments.filter(appointment => {
    const appointmentDate = new Date(`${appointment.date}T${appointment.time}`);
    const now = new Date();

    switch (filter) {
      case 'upcoming':
        return appointmentDate >= now;
      case 'past':
        return appointmentDate < now;
      default:
        return true;
    }
  }).sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const handleCancelAppointment = (id: string) => {
    const updated = appointments.filter(apt => apt.id !== id);
    setAppointments(updated);
    localStorage.setItem('bookly-appointments', JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Appointments</h2>
          <p className="text-gray-600">Manage your scheduled appointments</p>
        </div>
        <button onClick={onBack} className="btn-secondary">
          Back to Calendar
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="card">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {(['all', 'upcoming', 'past'] as const).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === filterType
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-4xl mb-4">📅</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No {filter !== 'all' ? filter : ''} appointments
          </h3>
          <p className="text-gray-500">
            {filter === 'upcoming' 
              ? "You don't have any upcoming appointments. Book one now!"
              : filter === 'past'
              ? "No past appointments to show."
              : "No appointments scheduled yet."
            }
          </p>
          {filter === 'upcoming' && (
            <button onClick={onBack} className="btn-primary mt-4">
              Book Appointment
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => {
            const appointmentDate = new Date(`${appointment.date}T${appointment.time}`);
            const isPast = appointmentDate < new Date();
            
            return (
              <div key={appointment.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-3 h-3 rounded-full ${isPast ? 'bg-gray-400' : 'bg-green-400'}`} />
                      <h3 className="text-lg font-semibold text-gray-900">
                        {appointment.service}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        isPast ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'
                      }`}>
                        {isPast ? 'Completed' : 'Upcoming'}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <p><strong>Client:</strong> {appointment.name}</p>
                        <p><strong>Email:</strong> {appointment.email}</p>
                        {appointment.phone && (
                          <p><strong>Phone:</strong> {appointment.phone}</p>
                        )}
                      </div>
                      <div>
                        <p><strong>Date:</strong> {appointmentDate.toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}</p>
                        <p><strong>Time:</strong> {appointment.time}</p>
                      </div>
                    </div>
                    
                    {appointment.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">
                          <strong>Notes:</strong> {appointment.notes}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {!isPast && (
                    <button
                      onClick={() => handleCancelAppointment(appointment.id)}
                      className="ml-4 text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
