import React from 'react';
import { clsx } from 'clsx';

const steps = [
  { id: 1, label: 'Booking' },
  { id: 2, label: 'Choose Truck' },
  { id: 3, label: 'Customer Info' },
  { id: 4, label: 'Order Summary' },
];

export const StepProgress = ({ currentStep }) => {
  return (
    <nav className="mb-8">
      <ol className="flex items-center justify-center gap-4 md:gap-8">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <li key={step.id} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={clsx(
                    'flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors',
                    isCompleted && 'border-emerald-400 bg-emerald-500/10 text-emerald-300',
                    isActive &&
                      'border-orange-400 bg-orange-500/10 text-orange-200 shadow-[0_0_0_1px_rgba(248,153,64,0.4)]',
                    !isActive && !isCompleted && 'border-slate-600 bg-slate-900 text-slate-300',
                  )}
                >
                  {isCompleted ? '✓' : step.id}
                </div>
                <span
                  className={clsx(
                    'ml-2 text-xs font-medium uppercase tracking-wide',
                    isActive ? 'text-orange-300' : 'text-slate-300',
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index !== steps.length - 1 && (
                <div className="mx-2 hidden w-10 border-t border-dashed border-slate-600 md:block" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepProgress;

