import Link from 'next/link';
import { site } from '@/lib/site';

const links = [
  { href: '/floor-plan', label: 'Spaces' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/services', label: 'Services' },
  { href: '/events', label: 'Events' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className='on-dark bg-ink text-white'>
      <div className='shell grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]'>
        <div>
          <p className='text-2xl font-bold font-stretch-expanded'>{site.name}</p>
          <address className='mt-3 not-italic text-white/85'>
            {site.address.map((line) => (
              <span
                key={line}
                className='block'
              >
                {line}
              </span>
            ))}
          </address>
        </div>
        <div>
          {site.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className='block py-1.5 hover:underline'
            >
              {phone.label}
            </a>
          ))}
          <a
            href={site.mapUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='block py-1.5 hover:underline'
          >
            Get directions
          </a>
        </div>
        <nav
          aria-label='Footer'
          className='grid grid-cols-2 gap-x-6 content-start'
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='py-1.5 hover:underline'
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className='shell pb-8 text-base text-white/75'>
        &copy; 2026 {site.name}
      </p>
    </footer>
  );
}
