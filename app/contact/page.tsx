import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';
import EnquiryForm from '@/components/EnquiryForm';
import PageIntro from '@/components/PageIntro';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Check a date',
  description:
    'Send your event date and guest count to Nova Auditorium on WhatsApp, or call us.',
};

export default function Contact() {
  return (
    <>
      <PageIntro title='Check a date'>
        Send us your event details on WhatsApp, or call.
      </PageIntro>
      <div className='shell grid gap-14 pb-20 md:pb-28 lg:grid-cols-[3fr_2fr] lg:gap-20'>
        {/* Shows the blank form until any choices in the link are read. */}
        <Suspense fallback={<ContactForm />}>
          <EnquiryForm />
        </Suspense>

        <div className='space-y-8'>
          <div>
            <h2 className='text-2xl'>Call us</h2>
            {site.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className='text-link mt-2 block w-fit py-1 text-xl'
              >
                {phone.label}
              </a>
            ))}
          </div>
          <div>
            <h2 className='text-2xl'>Office hours</h2>
            <dl className='mt-3 grid w-fit grid-cols-[auto_auto] gap-x-8'>
              <dt>Monday to Friday</dt>
              <dd>9 am to 6 pm</dd>
              <dt>Saturday</dt>
              <dd>10 am to 4 pm</dd>
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </dl>
          </div>
          <div>
            <h2 className='text-2xl'>Find us</h2>
            <address className='mt-3 not-italic'>
              {site.address.map((line) => (
                <span
                  key={line}
                  className='block'
                >
                  {line}
                </span>
              ))}
            </address>
            <a
              href={site.mapUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link mt-2 inline-block py-1'
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
