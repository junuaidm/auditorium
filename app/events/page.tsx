import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';

export const metadata: Metadata = { title: 'Events' };

export default function Events() {
  return (
    <>
      <PageIntro title='Events'>
        No public events are listed at the moment. To hold your own event here,
        send us your date and guest count.
      </PageIntro>
      <div className='shell pb-24'>
        <Link
          href='/contact'
          className='btn'
        >
          Check a date
        </Link>
      </div>
    </>
  );
}
