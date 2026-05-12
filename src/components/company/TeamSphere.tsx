import { TreeGallery, TreeSection } from './TreeGallery';

const treeSections: TreeSection[] = [
  {
    title: 'Core Operations',
    description: 'The backbone teams powering day-to-day excellence at 4AT.AI.',
    images: [
      { src: '/lovable-uploads/85th image.png', alt: 'Core Operations Team A' },
      { src: '/lovable-uploads/86th image.png', alt: 'Core Operations Team B' },
    ],
  },
  {
    title: 'Innovation & Growth',
    description: 'Forward-thinking squads driving product and platform evolution.',
    images: [
      { src: '/lovable-uploads/88th image.png', alt: 'Innovation Team' },
      { src: '/lovable-uploads/92th image.png', alt: 'Growth Team' },
    ],
  },
];

export const TeamSphere = () => (
  <TreeGallery
    heading="TeamSphere"
    subheading="Our specialized teams driving excellence across every domain at 4AT.AI."
    sections={treeSections}
  />
);
