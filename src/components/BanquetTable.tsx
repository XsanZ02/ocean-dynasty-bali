import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import Reveal from '@/src/components/motion/Reveal';
import { STUDIO_TABLETOP_IMAGE } from '@/src/data/foodStudio';
import { SIGNATURE_MENU } from '@/src/data/restaurant';
import { assetUrl } from '@/src/utils/assetUrl';
import type { BanquetPlan } from '@/src/types/restaurant';

type BanquetDiningMode = Exclude<BanquetPlan['diningMode'], undefined>;

interface BanquetTableProps {
  onBuildPlan: (plan: BanquetPlan) => void;
}

const DINING_MODE_OPTIONS: {
  id: BanquetDiningMode;
  label: string;
  capacity: string;
}[] = [
  { id: 'main-dining', label: 'Main Dining', capacity: '2–12 guests' },
  { id: 'private-dining', label: 'Private Suite', capacity: '8–24 guests' },
];

const BANQUET_DISHES = SIGNATURE_MENU.filter(
  (item) => item.image && item.customizableDishId
);

export default function BanquetTable({ onBuildPlan }: BanquetTableProps) {
  const [guestCount, setGuestCount] = useState(4);
  const [diningMode, setDiningMode] = useState<BanquetDiningMode>('main-dining');
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>([
    'steamed-tiger-grouper',
    'singapore-chili-crab',
  ]);

  const selectedDishes = BANQUET_DISHES.filter((dish) =>
    selectedDishIds.includes(dish.id)
  );

  function toggleDish(dishId: string) {
    setSelectedDishIds((current) =>
      current.includes(dishId)
        ? current.filter((id) => id !== dishId)
        : [...current, dishId]
    );
  }

  function handleDiningModeChange(nextMode: BanquetDiningMode) {
    setDiningMode(nextMode);
    setGuestCount((current) =>
      nextMode === 'private-dining'
        ? Math.max(8, Math.min(24, current))
        : Math.max(2, Math.min(12, current))
    );
  }

  const guestMinimum = diningMode === 'private-dining' ? 8 : 2;
  const guestMaximum = diningMode === 'private-dining' ? 24 : 12;

  return (
    <section
      id="banquet-table"
      aria-labelledby="banquet-table-heading"
      className="relative scroll-mt-20 bg-surface py-20 lg:scroll-mt-18 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal variant="fade-up">
              <p className="font-mono text-[11px] tracking-[0.12em] text-hero-bronze">
                03 · The Banquet Table
              </p>
              <h2
                id="banquet-table-heading"
                className="mt-3 font-display text-3xl font-normal leading-[1.08] tracking-tight text-ivory sm:text-4xl lg:text-[2.85rem]"
              >
                A table made to be shared.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-sand sm:text-base">
                Bring a few signature plates together for the table. Choose the dishes
                and party size; we’ll carry your selections into a concept inquiry.
              </p>
            </Reveal>

            <figure className="mt-8 border border-hero-bronze/25 bg-canvas/55 p-1.5 sm:p-2">
              <div
                className="grid min-h-62.5 grid-cols-2 content-center gap-3 bg-cover bg-center p-4 sm:min-h-75 sm:p-5"
                style={{
                  backgroundImage: `linear-gradient(rgba(14, 12, 11, 0.2), rgba(14, 12, 11, 0.2)), url("${assetUrl(STUDIO_TABLETOP_IMAGE)}")`,
                }}
              >
                {selectedDishes.length > 0 ? (
                  selectedDishes.map((dish, index) => {
                    const centered =
                      selectedDishes.length === 1 ||
                      (selectedDishes.length === 3 && index === 2);
                    return (
                      <div
                        key={dish.id}
                        className={`min-w-0 border border-hero-bronze/25 bg-canvas/90 p-1.5 sm:p-2 ${
                          centered ? 'col-span-2 mx-auto w-2/3' : ''
                        }`}
                      >
                        {dish.image && (
                          <img
                            src={assetUrl(dish.image)}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="aspect-4/3 w-full object-cover"
                          />
                        )}
                        <p className="mt-1.5 line-clamp-1 text-[10px] leading-tight text-ivory">
                          {dish.name}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <p className="col-span-2 px-4 py-8 text-center text-xs text-ivory">
                    Select a signature dish to begin your table plan.
                  </p>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 sm:px-2.5">
                <span className="font-mono text-[10px] tracking-widest text-hero-bronze">
                  TABLE PLAN PREVIEW
                </span>
                <span className="text-right text-[11px] text-sand-dim">
                  {guestCount} guests ·{' '}
                  {diningMode === 'private-dining' ? 'Private Suite' : 'Main Dining'}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="border-y border-hairline-subtle lg:col-span-7 lg:border">
            <div className="flex items-center justify-between gap-4 border-b border-hairline-subtle px-4 py-4 sm:px-6">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-sand-dim">
                  YOUR TABLE
                </p>
                <p className="mt-1 font-display text-xl text-ivory">
                  {guestCount} guests
                </p>
              </div>
              <div
                role="group"
                aria-label="Number of guests"
                className="flex items-center gap-1 border border-hairline-subtle p-1"
              >
                <button
                  type="button"
                  onClick={() =>
                    setGuestCount((count) => Math.max(guestMinimum, count - 1))
                  }
                  disabled={guestCount <= guestMinimum}
                  aria-label="Decrease number of guests"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-ivory transition-colors hover:text-brass disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-8 text-center font-mono text-xs tabular-nums text-ivory">
                  {guestCount}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setGuestCount((count) => Math.min(guestMaximum, count + 1))
                  }
                  disabled={guestCount >= guestMaximum}
                  aria-label="Increase number of guests"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-ivory transition-colors hover:text-brass disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              role="group"
              aria-label="Choose dining setting"
              className="grid grid-cols-2 gap-2 border-b border-hairline-subtle px-4 py-3 sm:px-6"
            >
              {DINING_MODE_OPTIONS.map((option) => {
                const selected = diningMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleDiningModeChange(option.id)}
                    className={`border px-3 py-2.5 text-left ${
                      selected
                        ? 'border-brass bg-surface-elevated'
                        : 'border-hairline-subtle hover:border-hairline'
                    }`}
                  >
                    <span className="block text-xs font-medium text-ivory">
                      {option.label}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] text-sand-dim">
                      {option.capacity}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="px-4 py-5 sm:px-6 sm:py-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-ivory">
                    Choose your signatures
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-sand">
                    Select the dishes you’d like to discuss for your table.
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-sand-dim tabular-nums">
                  {selectedDishes.length} / {BANQUET_DISHES.length}
                </span>
              </div>

              <div className="mt-5 divide-y divide-hairline-subtle border-y border-hairline-subtle">
                {BANQUET_DISHES.map((dish) => {
                  const selected = selectedDishIds.includes(dish.id);
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleDish(dish.id)}
                      className={`group flex w-full cursor-pointer items-center gap-4 py-3 text-left sm:gap-5 ${
                        selected ? 'text-ivory' : 'text-sand'
                      }`}
                    >
                      {dish.image && (
                        <img
                          src={assetUrl(dish.image)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-18 w-23 shrink-0 border border-hairline-subtle object-cover sm:h-19.5 sm:w-27"
                        />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg leading-tight sm:text-xl">
                          {dish.name}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] text-sand-dim">
                          {dish.pricingNote}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                          selected
                            ? 'border-brass bg-brass text-canvas'
                            : 'border-hairline text-transparent'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 bg-current" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col gap-4 border-t border-hairline-subtle pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div aria-live="polite" aria-atomic="true">
                  <p className="font-mono text-[10px] tracking-[0.08em] text-sand-dim">
                    TABLE SELECTION
                  </p>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-ivory">
                    {selectedDishes.length > 0
                      ? selectedDishes.map((dish) => dish.name).join(' · ')
                      : 'Choose at least one signature dish to continue.'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={selectedDishes.length === 0}
                  onClick={() =>
                    onBuildPlan({ guestCount, dishIds: selectedDishIds, diningMode })
                  }
                  className="w-full shrink-0 cursor-pointer border border-brass bg-brass px-5 py-3 text-xs font-semibold tracking-[0.04em] text-canvas transition-colors hover:border-brass-hover hover:bg-brass-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  Continue to Inquiry
                </button>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-sand-dim">
                Concept preview only. Your selections are saved with a local inquiry and
                are not sent to the restaurant.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
