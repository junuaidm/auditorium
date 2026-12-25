'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { Photo } from '@/lib/photos';

export default function PhotoSlider({
  label,
  photos,
}: {
  label: string;
  photos: Photo[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  // Slide a button press is heading for, so quick presses add up.
  const targetRef = useRef<number | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [current, setCurrent] = useState(0);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  const nearestSlide = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return 0;
    return Math.min(
      photos.length - 1,
      Math.max(0, Math.round(track.scrollLeft / track.clientWidth)),
    );
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    targetRef.current = index;
    setCurrent(index);
    track.scrollTo({ left: index * track.clientWidth });
  };

  const step = (by: number) => {
    const from = targetRef.current ?? nearestSlide();
    goTo((from + by + photos.length) % photos.length);
  };

  const onScroll = () => {
    if (targetRef.current === null) setCurrent(nearestSlide());
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      targetRef.current = null;
      setCurrent(nearestSlide());
    }, 150);
  };

  const arrowClass =
    'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink/75 text-2xl text-white hover:bg-ink';

  return (
    <section
      aria-roledescription='carousel'
      aria-label={label}
    >
      <div className='on-dark relative'>
        <button
          type='button'
          onClick={() => step(-1)}
          aria-label='Previous photo'
          className={`${arrowClass} left-3`}
        >
          <FiChevronLeft aria-hidden />
        </button>
        <button
          type='button'
          onClick={() => step(1)}
          aria-label='Next photo'
          className={`${arrowClass} right-3`}
        >
          <FiChevronRight aria-hidden />
        </button>
        <div
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          role='group'
          aria-label={`${label} photos`}
          className='flex snap-x snap-mandatory touch-manipulation overflow-x-auto overscroll-x-contain rounded-lg bg-ink [scrollbar-width:none] motion-safe:scroll-smooth'
        >
          {photos.map((photo, index) => (
            <div
              key={photo.title}
              role='group'
              aria-roledescription='slide'
              aria-label={`${index + 1} of ${photos.length}`}
              className='relative aspect-4/3 w-full shrink-0 snap-center'
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className='object-cover'
              />
            </div>
          ))}
        </div>
      </div>
      <div className='mt-3 flex items-center justify-between gap-4'>
        <p aria-live='polite'>{photos[current].title}</p>
        <div className='flex shrink-0'>
          {photos.map((photo, index) => (
            <button
              key={photo.title}
              type='button'
              onClick={() => goTo(index)}
              aria-label={`Show photo ${index + 1}: ${photo.title}`}
              aria-current={index === current ? 'true' : undefined}
              className='group grid h-8 min-w-7 place-items-center'
            >
              <span className='block h-2.5 w-2.5 rounded-full bg-slate group-hover:bg-ink group-aria-[current]:w-6 group-aria-[current]:bg-crimson' />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
