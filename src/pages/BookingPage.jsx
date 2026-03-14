import React from 'react';
import StepProgress from '../components/StepProgress.jsx';
import BookingForm from '../components/BookingForm.jsx';

const BookingPage = () => {
  return (
    <section className="pt-28 pb-16 px-4 md:px-6">
      <div className="mx-auto max-w-5xl">
        <StepProgress currentStep={1} />
        <BookingForm />
      </div>
    </section>
  );
};

export default BookingPage;

