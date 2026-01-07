import { useMemo, useState } from 'react';

const defaultPlans = [];

const FloorPlanViewer = ({ plans = defaultPlans }) => {
  const validPlans = useMemo(() => plans.filter(Boolean), [plans]);
  const [activePlanIndex, setActivePlanIndex] = useState(validPlans.length ? 0 : null);
  const [modalOpen, setModalOpen] = useState(false);

  if (!validPlans.length) {
    return (
      <div className="rounded-3xl border border-dashed border-blue-100 bg-blue-50/40 p-10 text-center text-sm text-blue-700">
        Floor plans are being curated. Register your interest to receive the latest layouts.
      </div>
    );
  }

  const activePlan = activePlanIndex != null ? validPlans[activePlanIndex] : null;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {validPlans.map((plan, index) => (
          <button
            key={plan.name}
            type="button"
            onClick={() => setActivePlanIndex(index)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              index === activePlanIndex
                ? 'bg-blue-600 text-white shadow'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            {plan.name}
          </button>
        ))}
      </div>

      {activePlan && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
              <img
                src={activePlan.image || '/images/r1.png'}
                alt={`${activePlan.name} floor plan`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="absolute bottom-5 right-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-blue-900 shadow hover:bg-white"
              >
                Expand Plan
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-500">
                Key Details
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-blue-900">{activePlan.name}</h3>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              {activePlan.area && (
                <div className="flex items-center justify-between rounded-2xl bg-blue-50/60 px-4 py-3 font-medium text-blue-800">
                  <span>Super Built-up</span>
                  <span>{activePlan.area}</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                {activePlan.bedrooms && (
                  <div className="rounded-2xl border border-blue-100 bg-blue-50/40 px-4 py-3 text-center text-blue-800">
                    <div className="text-xs uppercase tracking-wide">Bedrooms</div>
                    <div className="mt-1 text-lg font-semibold">{activePlan.bedrooms}</div>
                  </div>
                )}
                {activePlan.bathrooms && (
                  <div className="rounded-2xl border border-blue-100 bg-blue-50/40 px-4 py-3 text-center text-blue-800">
                    <div className="text-xs uppercase tracking-wide">Baths</div>
                    <div className="mt-1 text-lg font-semibold">{activePlan.bathrooms}</div>
                  </div>
                )}
              </div>
              {activePlan.description && (
                <p className="text-sm leading-relaxed text-slate-600">{activePlan.description}</p>
              )}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-800">
                Speak to our advisory team for furnishing packages and custom fit-outs.
              </div>
            </div>
          </div>
        </div>
      )}

      {modalOpen && activePlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="absolute right-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-white/25"
          >
            Close
          </button>
          <div className="max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-3xl bg-white p-4 shadow-xl">
            <img
              src={activePlan.image || '/images/r1.png'}
              alt={`${activePlan.name} expanded floor plan`}
              className="mx-auto h-full w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default FloorPlanViewer;
