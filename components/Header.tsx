'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { href: '/floor-plan', label: 'Spaces' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={pathname === link.href ? 'page' : undefined}
      onClick={() => setIsOpen(false)}
      className='py-3 font-medium decoration-crimson decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline'
    >
      {link.label}
    </Link>
  ));

  return (
    <header className='sticky top-0 z-40 bg-white border-b border-ink/15'>
      <nav
        aria-label='Main'
        className='shell flex items-center justify-between gap-4 py-2'
      >
        <Link
          href='/'
          onClick={() => setIsOpen(false)}
          className='py-2 text-xl sm:text-2xl font-bold font-stretch-expanded leading-none'
        >
          Nova Auditorium
        </Link>

        <div className='flex items-center gap-2 md:gap-8'>
          <div className='hidden md:flex gap-8'>{links}</div>
          <Link
            href='/contact'
            onClick={() => setIsOpen(false)}
            className='btn whitespace-nowrap max-sm:px-3 max-sm:text-base'
          >
            Check a date
          </Link>
          <button
            type='button'
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden grid place-items-center size-12 text-2xl'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls='mobile-menu'
          >
            {isOpen ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id='mobile-menu'
        hidden={!isOpen}
        className='md:hidden border-t border-ink/15'
      >
        <div className='shell flex flex-col py-3'>{links}</div>
      </div>
    </header>
  );
}
