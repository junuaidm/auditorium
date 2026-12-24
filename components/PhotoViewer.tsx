'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';

export interface Photo {
  src: StaticImageData;
  title: string;
  alt: string;
}

export default function PhotoViewer({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = photos[current];

  const step = (by: number) =>
    setCurrent((index) => (index + by + photos.length) % photos.length);

  // Browsers without closedby (Safari) need help closing on a backdrop click.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= box.left &&
        event.clientX <= box.right &&
        event.clientY >= box.top &&
        event.clientY <= box.bottom;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', closeOnBackdrop);
    return () => dialog.removeEventListener('click', closeOnBackdrop);
  }, []);

  const controlClass =
    'grid size-12 place-items-center rounded text-2xl hover:bg-white/15';

  return (
    <>
      <ul className='gap-4 sm:columns-2 lg:columns-3'>
        {photos.map((item, index) => (
          <li
            key={item.title}
            className='mb-8 break-inside-avoid'
          >
            <button
              type='button'
              onClick={() => {
                setCurrent(index);
                dialogRef.current?.showModal();
              }}
              className='block w-full cursor-zoom-in text-left'
            >
              <Image
                src={item.src}
                alt={item.alt}
                className='w-full'
              />
              <span className='mt-2 block font-semibold'>{item.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        {...{ closedby: 'any' }}
        aria-label='Photo viewer'
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1);
          if (event.key === 'ArrowLeft') step(-1);
        }}
        className='on-dark m-auto max-h-[95svh] max-w-[95vw] bg-ink p-3 text-white backdrop:bg-black/75'
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          className='mx-auto max-h-[calc(95svh-6rem)] w-auto object-contain'
        />
        <div className='mt-2 flex items-center justify-between gap-4'>
          <p aria-live='polite'>
            {photo.title} ({current + 1} of {photos.length})
          </p>
          <div className='flex'>
            <button
              type='button'
              onClick={() => step(-1)}
              aria-label='Previous photo'
              className={controlClass}
            >
              <FiChevronLeft aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => step(1)}
              aria-label='Next photo'
              className={controlClass}
            >
              <FiChevronRight aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => dialogRef.current?.close()}
              aria-label='Close photo viewer'
              className={controlClass}
            >
              <FiX aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
