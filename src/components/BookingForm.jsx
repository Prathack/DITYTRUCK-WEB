import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useBooking } from '../context/BookingContext.jsx';

const bookingSchema = z.object({
  pickupLocation: z.string().min(2, 'Pickup location is required'),
  returnToSameLocation: z.enum(['yes', 'no']),
  dropoffLocation: z.string().optional(),
  pickupDate: z.string().min(1, 'Pickup date is required'),
  pickupTime: z.string().min(1, 'Pickup time is required'),
  email: z.string().email('Enter a valid email address'),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the terms' }),
  }),
}).refine(
  (data) => data.returnToSameLocation === 'yes' || !!data.dropoffLocation?.trim(),
  {
    message: 'Dropoff location is required',
    path: ['dropoffLocation'],
  },
);

const timeOptions = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

const BookingForm = () => {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      pickupLocation: booking.pickupLocation,
      returnToSameLocation: booking.returnToSameLocation ? 'yes' : 'no',
      dropoffLocation: booking.dropoffLocation,
      pickupDate: booking.pickupDate,
      pickupTime: booking.pickupTime,
      email: booking.email,
      termsAccepted: false,
    },
  });

  const returnToSameLocation = watch('returnToSameLocation');

  const onSubmit = (values) => {
    updateBooking({
      pickupLocation: values.pickupLocation.trim(),
      returnToSameLocation: values.returnToSameLocation === 'yes',
      dropoffLocation:
        values.returnToSameLocation === 'yes'
          ? values.pickupLocation.trim()
          : values.dropoffLocation?.trim() ?? '',
      pickupDate: values.pickupDate,
      pickupTime: values.pickupTime,
      email: values.email.trim(),
    });

    navigate('/choose-truck');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex max-w-3xl flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-black/60 backdrop-blur"
    >
      <div>
        <h1 className="text-2xl font-semibold text-white">Start your truck reservation</h1>
        <p className="mt-1 text-sm text-slate-300">
          Choose your pickup details to see real-time truck availability and rates.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-200">
            Pick Up Location <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            placeholder="City, State or Zipcode"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none ring-0 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
            {...register('pickupLocation')}
          />
          {errors.pickupLocation && (
            <p className="mt-1 text-xs text-red-400">{errors.pickupLocation.message}</p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-200">
            Return to same location <span className="text-red-400">*</span>
          </span>
          <div className="mt-2 flex gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-slate-200">
              <input
                type="radio"
                value="yes"
                className="h-4 w-4 accent-orange-500"
                {...register('returnToSameLocation')}
              />
              Yes
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-slate-200">
              <input
                type="radio"
                value="no"
                className="h-4 w-4 accent-orange-500"
                {...register('returnToSameLocation')}
              />
              No
            </label>
          </div>
        </div>

        {returnToSameLocation === 'no' && (
          <div>
            <label className="block text-sm font-medium text-slate-200">
              Drop Off Location <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="City, State or Zipcode"
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none ring-0 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
              {...register('dropoffLocation')}
            />
            {errors.dropoffLocation && (
              <p className="mt-1 text-xs text-red-400">{errors.dropoffLocation.message}</p>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Pickup Date <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none ring-0 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
            {...register('pickupDate')}
          />
          {errors.pickupDate && (
            <p className="mt-1 text-xs text-red-400">{errors.pickupDate.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200">
            Pickup Time <span className="text-red-400">*</span>
          </label>
          <select
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none ring-0 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
            {...register('pickupTime')}
          >
            <option value="">Select a time</option>
            {timeOptions.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.pickupTime && (
            <p className="mt-1 text-xs text-red-400">{errors.pickupTime.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200">
            Contact Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none ring-0 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 md:flex-row md:items-center md:justify-between">
        <label className="inline-flex items-start gap-3 text-xs text-slate-300">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-900 accent-orange-500"
            {...register('termsAccepted')}
          />
          <span>
            I agree to the{' '}
            <button
              type="button"
              className="font-medium text-orange-300 underline-offset-2 hover:underline"
            >
              Terms & Conditions
            </button>
            .
          </span>
        </label>
        {errors.termsAccepted && (
          <p className="text-xs text-red-400">{errors.termsAccepted.message}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60 md:mt-0"
        >
          {isSubmitting ? 'Getting Rates...' : 'Get Rates'}
        </button>
      </div>
    </form>
  );
};

export default BookingForm;

