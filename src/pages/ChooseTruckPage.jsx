import React from 'react';
import { useNavigate } from 'react-router-dom';
import StepProgress from '../components/StepProgress.jsx';
import TruckCard from '../components/TruckCard.jsx';
import { trucks } from '../data/trucks.js';
import { useBooking } from '../context/BookingContext.jsx';

const ChooseTruckPage = () => {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();

  const handleSelectTruck = (truck) => {
    updateBooking({ selectedTruck: truck });
    navigate('/customer-info');
  };

  return (
    <section className="pt-28 pb-16 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <StepProgress currentStep={2} />
        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">Choose your truck</h1>
            <p className="mt-1 text-sm text-slate-300">
              Pick the size that best matches your move. All trucks include basic insurance and
              24/7 roadside assistance.
            </p>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trucks.map((truck) => (
            <TruckCard key={truck.id} truck={truck} onSelect={() => handleSelectTruck(truck)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseTruckPage;

