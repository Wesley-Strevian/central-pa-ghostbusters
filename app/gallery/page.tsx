import { PageHeader } from '@/components/ui/PageHeader';
import { getGallery } from '@/lib/data';
import { GalleryGrid } from './grid';

export const revalidate = 300;

export const metadata = {
  title: 'Gallery',
  description:
    'Ecto-1 under parade lights, packs on workbenches, kids mid-scream. Fifteen years of photos from Central PA Ghostbusters.',
};

export default async function GalleryPage() {
  const images = await getGallery();

  return (
    <>
      <PageHeader
        eyebrow="Containment Files"
        title="Gallery"
        subtitle="Parades, pack builds, Ecto-1 on the road, and the occasional kid mid-scream getting handed a replica trap."
      />
      <section className="container-prose py-12">
        <GalleryGrid images={images} />
      </section>
    </>
  );
}
