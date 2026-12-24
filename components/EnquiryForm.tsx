'use client';

import { useSearchParams } from 'next/navigation';
import ContactForm from '@/components/ContactForm';

// Fills in what the visitor already chose, e.g. /contact?event=Wedding&guests=300
export default function EnquiryForm() {
  const params = useSearchParams();
  return (
    <ContactForm
      event={params.get('event') ?? ''}
      guests={params.get('guests') ?? ''}
    />
  );
}
