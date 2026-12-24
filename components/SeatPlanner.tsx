'use client';

import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/lib/site';

// Two blocks of ten seats either side of the aisle, 25 rows back from the stage.
const ROWS = 25;
const PER_SIDE = 10;
const PITCH = 14;
const AISLE = 24;
const STAGE = 34;

const seats = Array.from({ length: ROWS * PER_SIDE * 2 }, (_, index) => {
  const row = Math.floor(index / (PER_SIDE * 2));
  const place = index % (PER_SIDE * 2);
  // Fill outwards from the aisle.
  const offset = Math.floor(place / 2);
  const above = place % 2 === 0;
  return {
    x: STAGE + row * PITCH,
    y: above
      ? (PER_SIDE - 1 - offset) * PITCH
      : PER_SIDE * PITCH + AISLE + offset * PITCH,
  };
});

const WIDTH = STAGE + ROWS * PITCH;
const HEIGHT = PER_SIDE * 2 * PITCH + AISLE;

export default function SeatPlanner() {
  const [guests, setGuests] = useState(300);
  const seated = Math.min(guests, site.hallSeats);
  const guestText = guests.toLocaleString('en-IN');

  return (
    <div className='grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16'>
      <div>
        <h2>How many guests are you expecting?</h2>
        <label
          htmlFor='guest-count'
          className='mt-8 block text-xl'
        >
          <span className='text-5xl font-bold tabular-nums'>{guestText}</span>{' '}
          guests
        </label>
        <input
          type='range'
          id='guest-count'
          min={50}
          max={site.diningCapacity}
          step={10}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          aria-valuetext={`${guestText} guests`}
          className='mt-2 h-12 w-full cursor-pointer'
        />
        <p className='min-h-[5rem]'>
          {guests <= site.hallSeats
            ? `Everyone can be seated in the hall at once, with ${site.hallSeats - guests} seats to spare.`
            : `The hall seats ${site.hallSeats} at a time and dining serves ${site.diningCapacity.toLocaleString('en-IN')}. Talk to us about how to plan a function this size.`}
        </p>
        <Link
          href={`/contact?guests=${guests}`}
          className='btn mt-4'
        >
          Enquire for {guestText} guests
        </Link>
      </div>

      <figure>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className='w-full'
          aria-hidden='true'
        >
          <rect
            y={HEIGHT * 0.2}
            width={16}
            height={HEIGHT * 0.6}
            className='fill-marigold'
          />
          {seats.map((seat, index) => (
            <rect
              key={index}
              x={seat.x}
              y={seat.y}
              width={10}
              height={10}
              rx={2}
              className={`transition-colors duration-300 motion-reduce:transition-none ${
                index < seated ? 'fill-crimson' : 'fill-slate/30'
              }`}
            />
          ))}
        </svg>
        <figcaption className='mt-3 text-base'>
          All 500 seats, facing the stage on the left. Drawn as a guide, not an
          exact seating plan.
        </figcaption>
      </figure>
    </div>
  );
}
