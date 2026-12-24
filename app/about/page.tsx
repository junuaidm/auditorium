import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { facilities } from '@/lib/site';
import venueEntrance from '@/public/images/events/business-meetings.jpeg';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Nova Auditorium is an event hall on Palazhi Road, Kozhikode, for weddings, family functions, conferences and school days.',
};

export default function About() {
  return (
    <>
      <PageIntro title='About Nova Auditorium'>
        An event hall on Palazhi Road, Kozhikode, for weddings, family
        functions, conferences and school days.
      </PageIntro>
      <div className='shell grid gap-10 pb-20 md:pb-28 lg:grid-cols-[3fr_2fr] lg:gap-16'>
        <Image
          src={venueEntrance}
          alt='The entrance to Nova Auditorium, with cars parked in the paved forecourt'
          className='w-full'
        />
        <div>
          <h2>At the venue</h2>
          <ul className='mt-6'>
            {facilities.map((facility) => (
              <li
                key={facility}
                className='border-b border-ink/20 py-2.5'
              >
                {facility}
              </li>
            ))}
          </ul>
          <Link
            href='/contact'
            className='btn mt-8'
          >
            Ask about a visit
          </Link>
        </div>
      </div>
    </>
  );
}
