import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import PhotoViewer from '@/components/PhotoViewer';
import { insidePhotos, outsidePhotos } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of the hall, the building and the grounds.',
};

const photos = [...insidePhotos, ...outsidePhotos];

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
