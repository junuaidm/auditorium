'use client';

import { useState } from 'react';
import { eventTypes, site } from '@/lib/site';

const eventOptions = [...eventTypes, 'Something else'];

const fieldClass =
  'w-full min-h-12 px-4 py-3 text-base bg-white text-ink border border-slate rounded';
const labelClass = 'block font-semibold mb-1.5';

interface ContactFormProps {
  event?: string;
  guests?: string;
}

export default function ContactForm({
  event = '',
  guests = '',
}: ContactFormProps) {
  // Kept so the visitor can reopen the chat if the browser blocked the new tab.
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();

    const text = [
      'Hello Nova Auditorium, I would like to enquire about an event.',
      '',
      `Name: ${field('name')}`,
      `Event: ${field('event')}`,
      field('date') && `Date: ${field('date')}`,
      field('guests') && `Guests: ${field('guests')}`,
      field('message') && `Message: ${field('message')}`,
    ]
      .filter((line, index) => line || index === 1)
      .join('\n');

    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener');
  };

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setWhatsappUrl('')}
      className='space-y-6'
    >
      <div>
        <label
          htmlFor='name'
          className={labelClass}
        >
          Name (required)
        </label>
        <input
          type='text'
          id='name'
          name='name'
          autoComplete='name'
          maxLength={100}
          className={fieldClass}
          required
        />
      </div>
      <div>
        <label
          htmlFor='event'
          className={labelClass}
        >
          Type of event (required)
        </label>
        <select
          id='event'
          name='event'
          defaultValue={eventOptions.includes(event) ? event : ''}
          className={fieldClass}
          required
        >
          <option
            value=''
            disabled
          >
            Choose one
          </option>
          {eventOptions.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
        <div>
          <label
            htmlFor='date'
            className={labelClass}
          >
            Date
          </label>
          <input
            type='date'
            id='date'
            name='date'
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor='guests'
            className={labelClass}
          >
            Number of guests
          </label>
          <input
            type='text'
            id='guests'
            name='guests'
            defaultValue={guests}
            inputMode='numeric'
            maxLength={20}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label
          htmlFor='message'
          className={labelClass}
        >
          Anything else we should know
        </label>
        <textarea
          id='message'
          name='message'
          rows={4}
          maxLength={1000}
          className={fieldClass}
        ></textarea>
      </div>
      <button
        type='submit'
        aria-describedby='whatsapp-help'
        className='btn w-full'
      >
        Continue in WhatsApp
      </button>
      <p
        id='whatsapp-help'
        className='text-base'
      >
        This opens WhatsApp with your details filled in. Nothing is sent until
        you press send there. No WhatsApp? Call{' '}
        <a
          href={site.phones[0].href}
          className='text-link'
        >
          {site.phones[0].label}
        </a>
        .
      </p>
      <div role='status'>
        {whatsappUrl && (
          <p className='bg-mist p-4 rounded'>
            Your message is ready. Press send in WhatsApp to finish.{' '}
            <a
              href={whatsappUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link'
            >
              Open WhatsApp again
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
