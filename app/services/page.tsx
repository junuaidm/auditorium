import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Event planning, audio-visual support, catering, seating layouts, security and parking at Nova Auditorium, Kozhikode.',
};

const services = [
  {
    title: 'Event planning',
    text: 'Our team helps you plan the day and coordinates it on site.',
  },
  {
    title: 'Audio-visual',
    text: 'Sound and presentation equipment, with technical support.',
  },
  {
    title: 'Catering',
    text: 'Food and drink from our preferred caterers, with a kitchen on site.',
  },
  {
    title: 'Layout and setup',
    text: 'Seating and stage arranged to suit your event.',
  },
  {
    title: 'Security',
    text: 'CCTV across the venue and safety arrangements for every event.',
  },
  {
    title: 'Parking and access',
    text: 'On-site parking, with room at the gate for coaches to drop off.',
  },
];

export default function Services() {
  return (
    <>
      <PageIntro title='Services'>
        Tell us what your event needs and we will confirm what we can arrange.
      </PageIntro>
      <div className='shell pb-20 md:pb-28'>
        <dl>
          {services.map((service) => (
            <div
              key={service.title}
              className='grid gap-x-12 border-t border-ink/20 py-6 md:grid-cols-[1fr_2fr]'
            >
              <dt className='text-2xl font-bold'>{service.title}</dt>
              <dd className='max-w-[60ch]'>{service.text}</dd>
            </div>
          ))}
        </dl>
        <Link
          href='/contact'
          className='btn mt-6'
        >
          Ask about services
        </Link>
      </div>
    </>
  );
}
