import React from 'react';
import { useBooking } from '../context/BookingContext.jsx';

const SummaryRow = ({ label, value }) => (
  <div className="flex justify-between text-sm text-slate-200">
    <span className="text-slate-400">{label}</span>
    <span className="font-medium">{value || '—'}</span>
  </div>
);

export const OrderSummary = () => {
  const { booking } = useBooking();

  const {
    pickupLocation,
    dropoffLocation,
    returnToSameLocation,
    pickupDate,
    pickupTime,
    email,
    selectedTruck,
    customerInfo,
  } = booking;

  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-black/60 backdrop-blur">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Order Summary</h2>
          <p className="mt-1 text-sm text-slate-300">
            Review your trip details before confirming your booking.
          </p>
        </div>
        {selectedTruck && (
          <div className="rounded-2xl bg-slate-900/80 px-4 py-2 text-right">
            <p className="text-xs uppercase tracking-wide text-slate-400">Estimated Daily Rate</p>
            <p className="text-2xl font-semibold text-orange-300">
              ${selectedTruck.price.toFixed(2)}
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-slate-900/80 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Trip Details
          </h3>
          <SummaryRow label="Pickup Location" value={pickupLocation} />
          <SummaryRow
            label="Dropoff Location"
            value={returnToSameLocation ? pickupLocation : dropoffLocation}
          />
          <SummaryRow label="Pickup Date" value={pickupDate} />
          <SummaryRow label="Pickup Time" value={pickupTime} />
          <SummaryRow label="Contact Email" value={email} />
        </div>

        <div className="space-y-4 rounded-2xl bg-slate-900/80 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Vehicle & Driver
          </h3>
          <SummaryRow label="Vehicle" value={selectedTruck?.name} />
          <SummaryRow label="Size" value={selectedTruck?.size} />
          <SummaryRow label="Passenger Capacity" value={selectedTruck?.passengerCapacity} />
          <div className="my-2 border-t border-slate-800" />
          <SummaryRow
            label="Customer"
            value={
              customerInfo.firstName || customerInfo.lastName
                ? `${customerInfo.firstName} ${customerInfo.lastName}`.trim()
                : undefined
            }
          />
          <SummaryRow label="Driver Age" value={customerInfo.driverAge} />
          <SummaryRow label="Phone" value={customerInfo.phone} />
          <SummaryRow
            label="Address"
            value={
              customerInfo.street
                ? `${customerInfo.street}, ${customerInfo.city}, ${customerInfo.state} ${customerInfo.zip}`
                : undefined
            }
          />
        </div>
      </div>
    </section>
  );
};

export default OrderSummary;

