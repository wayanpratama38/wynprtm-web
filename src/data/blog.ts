export interface BlogTag {
  id: number;
  tag: string;
  color: 'brand' | 'green' | 'yellow' | 'red' | 'purple';
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  tags: BlogTag[];
  readingTime: number;
  date: string;
  contentFile: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'kenapa-javascript',
    title: 'Kenapa Javascript?',
    description:
      'Kenapa Javascript secara vanilla jadi lebih memudahkan bagi pengembangan saat ini?',
    tags: [
      { id: 1, tag: '#tech', color: 'brand' },
      { id: 2, tag: '#design', color: 'purple' },
    ],
    readingTime: 5,
    date: '2025-01-15',
    contentFile: 'kenapa-javascript.md',
  },
  {
    id: 2,
    slug: 'hidup-membosankan',
    title: 'Hidup Membosankan',
    description:
      'Hidup membosankan terkadang menjadi sebuah tantangan tersendiri di era dimana dopamine bisa didapatkan secara mudah',
    tags: [{ id: 1, tag: '#life', color: 'yellow' }],
    readingTime: 10,
    date: '2025-02-20',
    contentFile: 'hidup-membosankan.md',
  },
  {
    id: 3,
    slug: 'revisit-monster-hunter',
    title: 'Revisit Monster Hunter Series',
    description:
      'Seperti comfort food, series ini bikin kembali terus entah di waktu atau masa apapun, selalu menyenangkan.',
    tags: [{ id: 1, tag: '#fun', color: 'yellow' }],
    readingTime: 7,
    date: '2025-03-10',
    contentFile: 'revisit-monster-hunter.md',
  },
];
