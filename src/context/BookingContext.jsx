import React, { createContext, useContext, useMemo, useState } from 'react';

const BookingContext = createContext(undefined);

const initialState = {
  pickupLocation: '',
  dropoffLocation: '',
  returnToSameLocation: true,
  pickupDate: '',
  pickupTime: '',
  email: '',
  selectedTruck: null,
  customerInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    driverAge: '',
    street: '',
    city: '',
    state: '',
    zip: '',
  },
};

export const BookingProvider = ({ children }) => {
  const [booking, setBooking] = useState(initialState);

  const updateBooking = (updates) => {
    setBooking((prev) => ({ ...prev, ...updates }));
  };

  const resetBooking = () => setBooking(initialState);

  const value = useMemo(
    () => ({
      booking,
      updateBooking,
      resetBooking,
    }),
    [booking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
};

