import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import PhotoViewer, { type Photo } from '@/components/PhotoViewer';
import decoratedHall from '@/public/images/gallery/conference-hall.jpeg';
import mainHall from '@/public/images/gallery/grand-ballroom.jpeg';
import venueAtNight from '@/public/images/gallery/outdoor-venue.jpeg';
import walkway from '@/public/images/gallery/green-room.jpeg';
import venueFront from '@/public/images/hero/hero-banner.jpeg';
import gate from '@/public/images/events/birthday-parties.jpeg';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of the hall, the building and the grounds.',
};

const photos: Photo[] = [
  {
    src: decoratedHall,
    title: 'Hall set for a wedding',
    alt: 'Guests in red chairs watching a wedding party on a stage draped in gold',
  },
  {
    src: venueAtNight,
    title: 'Lit up for an evening event',
    alt: 'The building at night, covered in strings of warm lights',
  },
  {
    src: mainHall,
    title: 'Stage and seating',
    alt: 'Rows of red chairs either side of a marble aisle, facing a stage with red and white drapes',
  },
  {
    src: venueFront,
    title: 'Front of the venue',
    alt: 'The brick and glass front of the building in daylight',
  },
  {
    src: gate,
    title: 'Coach access at the gate',
    alt: 'A coach pulling in beside the venue gate on Palazhi Road',
  },
  {
    src: walkway,
    title: 'Garden walkway',
    alt: 'A paved path beside the building, edged with orange flowers',
  },
];

export default function Gallery() {
  return (
    <>
      <PageIntro title='See the venue'>
        Select a photo to view it larger.
      </PageIntro>
      <div className='shell pb-16 md:pb-24'>
        <PhotoViewer photos={photos} />
      </div>
    </>
  );
}
