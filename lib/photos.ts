import type { StaticImageData } from 'next/image';
import decoratedHall from '@/public/images/gallery/conference-hall.jpeg';
import mainHall from '@/public/images/gallery/grand-ballroom.jpeg';
import venueAtNight from '@/public/images/gallery/outdoor-venue.jpeg';
import walkway from '@/public/images/gallery/green-room.jpeg';
import venueFront from '@/public/images/hero/hero-banner.jpeg';
import courtyard from '@/public/images/events/business-meetings.jpeg';
import gate from '@/public/images/events/birthday-parties.jpeg';

export interface Photo {
  src: StaticImageData;
  title: string;
  alt: string;
}

// To add a photo, import it above and add it to one of these two lists. It
// then appears in the home page slider and on the gallery page.
export const insidePhotos: Photo[] = [
  {
    src: mainHall,
    title: 'Stage and seating',
    alt: 'Rows of red chairs either side of a marble aisle, facing a stage with red and white drapes',
  },
  {
    src: decoratedHall,
    title: 'Hall set for a wedding',
    alt: 'Guests in red chairs watching a wedding party on a stage draped in gold',
  },
];

export const outsidePhotos: Photo[] = [
  {
    src: courtyard,
    title: 'Courtyard and parking',
    alt: 'The brick front of the building beside a paved courtyard with parked cars and palm trees',
  },
  {
    src: venueAtNight,
    title: 'Lit up for an evening event',
    alt: 'The building at night, covered in strings of warm lights',
  },
  {
    src: walkway,
    title: 'Garden walkway',
    alt: 'A paved path beside the building, edged with orange flowers',
  },
  {
    src: gate,
    title: 'Coach access at the gate',
    alt: 'A coach pulling in beside the venue gate on Palazhi Road',
  },
  {
    src: venueFront,
    title: 'Front of the venue',
    alt: 'The brick and glass front of the building in daylight',
  },
];
