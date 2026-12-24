import type { Metadata } from 'next';
import { Anek_Latin } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

const anek = Anek_Latin({
  variable: '--font-anek',
  subsets: ['latin'],
  axes: ['wdth'],
});

export const metadata: Metadata = {
  title: {
    default: 'Nova Auditorium, Kozhikode | Wedding and event hall',
    template: '%s | Nova Auditorium, Kozhikode',
  },
  description:
    'Air-conditioned 500-seat hall with dining for 1,500 near Hilite Mall, Kozhikode. Book weddings, engagements, conferences and family functions.',
};

// Helps search engines show the address and phone number.
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'EventVenue',
  name: site.name,
  telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
  maximumAttendeeCapacity: site.hallSeats,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Near Hilite Mall, Palazhi Road, Palazhi',
    addressLocality: 'Kozhikode',
    addressRegion: 'Kerala',
    postalCode: '673014',
    addressCountry: 'IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${anek.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4'
        >
          Skip to content
        </a>
        <Header />
        <main
          id='main'
          className='grow'
        >
          {children}
        </main>
        <Footer />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
