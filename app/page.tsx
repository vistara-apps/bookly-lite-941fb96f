
'use client';

import { useMiniKit, useAddFrame, useOpenUrl, useNotification } from '@coinbase/onchainkit/minikit';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { BookingCalendar } from './components/BookingCalendar';
import { AppointmentForm } from './components/AppointmentForm';
import { AppointmentList } from './components/AppointmentList';
import { Header } from './components/Header';

export default function Home() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [currentView, setCurrentView] = useState<'calendar' | 'form' | 'list'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame();
    if (result) {
      setFrameAdded(true);
      console.log('Frame added:', result.url, result.token);
    }
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added && !frameAdded) {
      return (
        <button
          onClick={handleAddFrame}
          className="bg-primary text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors"
        >
          Save App
        </button>
      );
    }
    return null;
  }, [context, frameAdded, handleAddFrame]);

  const handleBookingConfirm = useCallback(async (bookingDetails: any) => {
    try {
      await sendNotification({
        title: 'Booking Confirmed! 📅',
        body: `Your appointment on ${bookingDetails.date} at ${bookingDetails.time} has been confirmed.`
      });
      setCurrentView('list');
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  }, [sendNotification]);

  const handleTimeSelect = useCallback((date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setCurrentView('form');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header 
        saveFrameButton={saveFrameButton}
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenUrl={openUrl}
      />
      
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {currentView === 'calendar' && (
          <BookingCalendar onTimeSelect={handleTimeSelect} />
        )}
        
        {currentView === 'form' && (
          <AppointmentForm
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onConfirm={handleBookingConfirm}
            onBack={() => setCurrentView('calendar')}
          />
        )}
        
        {currentView === 'list' && (
          <AppointmentList onBack={() => setCurrentView('calendar')} />
        )}
      </main>

      <footer className="mt-8 py-4 text-center text-sm text-gray-500">
        <button
          onClick={() => openUrl('https://base.org')}
          className="hover:text-primary transition-colors"
        >
          Built on Base with MiniKit
        </button>
      </footer>
    </div>
  );
}
