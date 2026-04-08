export interface Photo {
  id: string;
  url: string;
  title: string;
  tags: string[];
  likes: number;
  downloads: number;
  views: number;
  photographer?: string;
  dateTaken?: string;
}

export const mockPhotos: Photo[] = [
  {
    id: '1',
    url: '/placeholder-1.jpg',
    title: 'Sunset Landscape',
    tags: ['landscape', 'sunset', 'nature'],
    likes: 124,
    downloads: 45,
    views: 1205,
    photographer: 'John Doe',
    dateTaken: '2024-01-15'
  },
  {
    id: '2',
    url: '/placeholder-2.jpg',
    title: 'Portrait Study',
    tags: ['portrait', 'studio', 'professional'],
    likes: 89,
    downloads: 23,
    views: 892,
    photographer: 'Jane Smith',
    dateTaken: '2024-01-10'
  },
  {
    id: '3',
    url: '/placeholder-3.jpg',
    title: 'Architecture',
    tags: ['architecture', 'building', 'city'],
    likes: 156,
    downloads: 67,
    views: 1543,
    photographer: 'Mike Johnson',
    dateTaken: '2024-01-08'
  },
  {
    id: '4',
    url: '/placeholder-4.jpg',
    title: 'Nature Close-up',
    tags: ['macro', 'nature', 'flowers'],
    likes: 203,
    downloads: 89,
    views: 2134,
    photographer: 'Sarah Wilson',
    dateTaken: '2024-01-05'
  },
  {
    id: '5',
    url: '/placeholder-5.jpg',
    title: 'Street Photography',
    tags: ['street', 'candid', 'urban'],
    likes: 91,
    downloads: 34,
    views: 765,
    photographer: 'Alex Brown',
    dateTaken: '2024-01-03'
  },
  {
    id: '6',
    url: '/placeholder-6.jpg',
    title: 'Wedding Moment',
    tags: ['wedding', 'love', 'ceremony'],
    likes: 267,
    downloads: 112,
    views: 3421,
    photographer: 'Emma Davis',
    dateTaken: '2024-01-01'
  },
  {
    id: '7',
    url: '/placeholder-7.jpg',
    title: 'Mountain Vista',
    tags: ['landscape', 'mountain', 'adventure'],
    likes: 189,
    downloads: 78,
    views: 1876,
    photographer: 'David Chen',
    dateTaken: '2023-12-28'
  },
  {
    id: '8',
    url: '/placeholder-8.jpg',
    title: 'Urban Nightscape',
    tags: ['night', 'city', 'lights'],
    likes: 234,
    downloads: 95,
    views: 2543,
    photographer: 'Lisa Martinez',
    dateTaken: '2023-12-25'
  },
  {
    id: '9',
    url: '/placeholder-9.jpg',
    title: 'Wildlife Portrait',
    tags: ['wildlife', 'nature', 'animal'],
    likes: 312,
    downloads: 143,
    views: 4321,
    photographer: 'Tom Anderson',
    dateTaken: '2023-12-20'
  },
  {
    id: '10',
    url: '/placeholder-10.jpg',
    title: 'Autumn Forest Path',
    tags: ['landscape', 'autumn', 'forest', 'nature'],
    likes: 178,
    downloads: 67,
    views: 1843,
    photographer: 'Rachel Green',
    dateTaken: '2026-02-14'
  },
  {
    id: '11',
    url: '/placeholder-11.jpg',
    title: 'Coastal Cliffs at Dawn',
    tags: ['seascape', 'cliffs', 'dawn', 'ocean', 'dramatic'],
    likes: 295,
    downloads: 118,
    views: 3156,
    photographer: 'Omar Khalil',
    dateTaken: '2026-03-22'
  },
  {
    id: '12',
    url: '/placeholder-12.jpg',
    title: 'City Rooftop Sunrise',
    tags: ['city', 'sunrise', 'urban', 'rooftop'],
    likes: 142,
    downloads: 48,
    views: 1360,
    photographer: 'Maya Patel',
    dateTaken: '2026-04-01'
  },
  {
    id: '13',
    url: '/placeholder-13.jpg',
    title: 'Historic Bridge Silhouette',
    tags: ['architecture', 'bridge', 'silhouette', 'evening'],
    likes: 213,
    downloads: 82,
    views: 2024,
    photographer: 'Chen Li',
    dateTaken: '2025-11-20'
  },
  {
    id: '14',
    url: '/placeholder-14.jpg',
    title: 'Golden Meadow',
    tags: ['landscape', 'meadow', 'golden-hour', 'nature'],
    likes: 167,
    downloads: 59,
    views: 1487,
    photographer: 'Carlos Rivera',
    dateTaken: '2026-01-10'
  }
];
