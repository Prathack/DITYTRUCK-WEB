import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepProgress from '../components/StepProgress.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import { useBooking } from '../context/BookingContext.jsx';
import { bookingApi } from '../services/api.js';

const OrderDetailsPage = () => {
  const navigate = useNavigate();
  const { booking, resetBooking } = useBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationId, setConfirmationId] = useState('');

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      // Prepare payload for FastAPI backend
      const payload = {
        ...booking,
        customerInfo: booking.customerInfo,
        selectedTruckId: booking.selectedTruck?.id,
      };

      const response = await bookingApi.createBooking(payload);
      const id = response?.data?.bookingId || 'TEMP-BOOKING-ID';
      setConfirmationId(id);
      // For now just show a simple confirmation; in real app, navigate to a dedicated confirmation page
      // eslint-disable-next-line no-alert
      alert(`Booking confirmed! Confirmation ID: ${id}`);
      resetBooking();
      navigate('/');
    } catch (error) {
      // eslint-disable-next-line no-alert
      alert('Something went wrong while confirming your booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pt-28 pb-16 px-4 md:px-6">
      <div className="mx-auto max-w-5xl">
        <StepProgress currentStep={4} />
        <OrderSummary />
        <div className="mx-auto mt-6 flex max-w-4xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-slate-400">
            By confirming, you agree to DityTruck&apos;s rental terms, insurance policies, and
            mileage rules.
            {confirmationId && (
              <div className="mt-1 text-emerald-400">
                Confirmation ID: <span className="font-semibold">{confirmationId}</span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <button
              type="button"
              onClick={() => navigate('/customer-info')}
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-slate-500 hover:bg-slate-900/80"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderDetailsPage;

