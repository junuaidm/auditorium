import Image from 'next/image';
import Link from 'next/link';
import PhotoSlider from '@/components/PhotoSlider';
import SeatPlanner from '@/components/SeatPlanner';
import { insidePhotos, outsidePhotos } from '@/lib/photos';
import { eventTypes, facilities, site } from '@/lib/site';
import courtyard from '@/public/images/events/business-meetings.jpeg';
import decoratedHall from '@/public/images/gallery/conference-hall.jpeg';
import venueFront from '@/public/images/hero/hero-banner.jpeg';

export default function Home() {
  return (
    <>
      <section className='on-dark bg-ink text-white'>
        <div className='grid md:min-h-[min(44rem,calc(100svh-4.5rem))] md:grid-cols-[1fr_minmax(20rem,42%)]'>
          <div className='flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] py-14 md:py-20 xl:pl-[max(3rem,calc((100vw-78rem)/2+3rem))]'>
            <h1>Celebrate your dreams at Nova Auditorium</h1>
            <p className='mt-6 max-w-[34ch] text-xl md:text-2xl md:leading-snug'>
              An air-conditioned hall for 500 and dining for 1,500, near Hilite
              Mall in Kozhikode.
            </p>
            <div className='mt-9 flex flex-wrap items-center gap-x-8 gap-y-4'>
              <Link
                href='/contact'
                className='btn btn-light'
              >
                Check a date
              </Link>
              <a
                href={site.phones[0].href}
                className='text-link py-2'
              >
                Call {site.phones[0].label}
              </a>
            </div>
          </div>
          <div className='relative min-h-[26rem] max-md:order-first max-md:min-h-[20rem]'>
            <Image
              src={venueFront}
              alt='The brick and glass front of Nova Auditorium on a sunny day, its entrance draped in gold'
              fill
              preload
              className='object-cover object-right'
            />
          </div>
        </div>
      </section>

      <section className='py-16 md:py-28'>
        <div className='shell'>
          <SeatPlanner />
        </div>
      </section>

      <section className='pb-16 md:pb-28'>
        <div className='shell'>
          <div className='flex flex-wrap items-end justify-between gap-x-8 gap-y-2'>
            <h2>Look around the venue</h2>
            <Link
              href='/gallery'
              className='text-link py-2'
            >
              See all photos
            </Link>
          </div>
          <div className='mt-8 grid gap-10 md:grid-cols-2 md:gap-8'>
            <div>
              <h3 className='mb-3 text-xl font-bold'>Inside the hall</h3>
              <PhotoSlider
                label='Inside the hall'
                photos={insidePhotos}
              />
            </div>
            <div>
              <h3 className='mb-3 text-xl font-bold'>Outside</h3>
              <PhotoSlider
                label='Outside'
                photos={outsidePhotos}
              />
            </div>
          </div>
        </div>
      </section>

      <section className='bg-mist'>
        <div className='grid lg:grid-cols-2'>
          <div className='relative min-h-[20rem] lg:min-h-[42rem]'>
            <Image
              src={decoratedHall}
              alt='A wedding in the main hall, with gold drapes across the stage and guests in red chairs'
              fill
              className='object-cover'
            />
          </div>
          <div className='px-[clamp(1.25rem,4vw,3rem)] py-16 lg:px-16 xl:pr-[max(3rem,calc((100vw-78rem)/2+3rem))]'>
            <h2>What are you celebrating?</h2>
            <p className='mt-4'>Choose an occasion to start your enquiry.</p>
            <ul className='mt-6'>
              {eventTypes.map((type) => (
                <li key={type}>
                  <Link
                    href={`/contact?event=${encodeURIComponent(type)}`}
                    className='block border-b border-ink/20 py-2.5 text-xl font-semibold hover:border-crimson hover:text-crimson md:text-2xl'
                  >
                    {type}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className='py-16 md:py-28'>
        <div className='shell grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16'>
          <Image
            src={courtyard}
            alt='The paved courtyard outside Nova Auditorium, with parked cars and palm trees'
            className='w-full'
          />
          <div>
            <h2>1.1 km from Hilite Mall</h2>
            <p className='mt-5'>
              Turn onto Palazhi Road at Hilite Mall and follow it to the
              auditorium. Cars can park on site.
            </p>
            <a
              href={site.mapUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link mt-4 inline-block py-2'
            >
              Get directions
            </a>
            <h3 className='mt-8 text-xl font-bold'>At the venue</h3>
            <ul className='mt-2 columns-2 gap-6'>
              {facilities.map((facility) => (
                <li
                  key={facility}
                  className='break-inside-avoid py-1'
                >
                  {facility}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
