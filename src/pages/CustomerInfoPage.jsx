import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import StepProgress from '../components/StepProgress.jsx';
import { useBooking } from '../context/BookingContext.jsx';

const customerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Phone number is required'),
  driverAge: z.string().min(1, 'Driver age is required'),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zip: z.string().min(3, 'Zip code is required'),
});

const CustomerInfoPage = () => {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: booking.customerInfo,
  });

  const onSubmit = (values) => {
    updateBooking({ customerInfo: values });
    navigate('/order-details');
  };

  return (
    <section className="pt-28 pb-16 px-4 md:px-6">
      <div className="mx-auto max-w-4xl">
        <StepProgress currentStep={3} />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-black/60 backdrop-blur"
        >
          <div>
            <h1 className="text-2xl font-semibold text-white">Customer information</h1>
            <p className="mt-1 text-sm text-slate-300">
              We’ll use these details for your rental agreement and trip notifications.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-200">
                First Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('firstName')}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-2 00">
                Last Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('lastName')}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-200">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('email')}
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-200">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('phone')}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="block text-sm font-medium text-slate-200">
                Driver Age <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                min={18}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('driverAge')}
              />
              {errors.driverAge && (
                <p className="mt-1 text-xs text-red-400">{errors.driverAge.message}</p>
              )}
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-slate-200">
                Street Address <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('street')}
              />
              {errors.street && (
                <p className="mt-1 text-xs text-red-400">{errors.street.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-200">
                City <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('city')}
              />
              {errors.city && <p className="mt-1 text-xs text-red-400">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-200">
                State <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('state')}
              />
              {errors.state && (
                <p className="mt-1 text-xs text-red-400">{errors.state.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-200">
                Zip Code <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/60"
                {...register('zip')}
              />
              {errors.zip && <p className="mt-1 text-xs text-red-400">{errors.zip.message}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 md:flex-row md:items-center md:justify-end">
            <button
              type="button"
              onClick={() => navigate('/choose-truck')}
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-slate-500 hover:bg-slate-900/80"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Saving...' : 'Continue to Order Details'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CustomerInfoPage;

