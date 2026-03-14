import React from 'react';

const TruckCard = ({ truck, onSelect }) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-lg shadow-black/40 backdrop-blur-sm transition hover:-translate-y-1 hover:border-orange-400/70 hover:shadow-orange-500/20">
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={truck.image}
          alt={truck.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/0" />
        <div className="absolute bottom-3 left-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200">
          {truck.size}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{truck.name}</h3>
          <p className="mt-1 text-xs text-slate-300">{truck.capacity}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
          <span className="rounded-lg bg-slate-800/80 px-2 py-1">
            <span className="font-semibold text-slate-100">Load:</span> {truck.loadCapacity}
          </span>
          <span className="rounded-lg bg-slate-800/80 px-2 py-1">
            <span className="font-semibold text-slate-100">Passengers:</span> {truck.passengerCapacity}
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <span className="text-xs uppercase tracking-wide text-slate-400">From</span>
            <div className="text-xl font-semibold text-orange-300">
              ${truck.price.toFixed(2)}{' '}
              <span className="text-xs font-normal text-slate-300">/ day</span>
            </div>
          </div>
          <button
            onClick={onSelect}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Select Truck
          </button>
        </div>
      </div>
    </div>
  );
};

export default TruckCard;

