import type { Metadata } from 'next';
import Image from 'next/image';
import PageIntro from '@/components/PageIntro';
import SeatPlanner from '@/components/SeatPlanner';
import mainHall from '@/public/images/gallery/grand-ballroom.jpeg';

export const metadata: Metadata = {
  title: 'Spaces',
  description:
    'A 500-seat air-conditioned hall facing the stage, dining for 1,500 and an on-site kitchen.',
};

export default function Spaces() {
  return (
    <>
      <PageIntro title='The hall and dining'>
        One air-conditioned hall facing the stage, with dining and a kitchen on
        site.
      </PageIntro>
      <div className='shell'>
        <Image
          src={mainHall}
          alt='The main hall from the back: red chairs either side of a wide marble aisle, facing a stage with red and white drapes'
          preload
          className='max-h-[38rem] w-full object-cover object-[50%_60%]'
        />
        <dl className='grid gap-x-16 gap-y-8 py-12 md:grid-cols-3'>
          <div>
            <dt className='text-2xl font-bold'>Main hall</dt>
            <dd className='mt-1'>
              Seats 500, with centralised air conditioning and a centre aisle.
            </dd>
          </div>
          <div>
            <dt className='text-2xl font-bold'>Dining</dt>
            <dd className='mt-1'>Dining facility for 1,500 guests.</dd>
          </div>
          <div>
            <dt className='text-2xl font-bold'>Kitchen</dt>
            <dd className='mt-1'>
              A spacious kitchen on site, supplied with well water.
            </dd>
          </div>
        </dl>
      </div>
      <section className='bg-mist py-16 md:py-24'>
        <div className='shell'>
          <SeatPlanner />
        </div>
      </section>
    </>
  );
}
