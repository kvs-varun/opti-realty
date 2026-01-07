import { greenwoodSummary } from '@/src/properties/greenwood-heights/data';

export const projects = [
  {
    ...greenwoodSummary,
    highlights: [
      '18.4 Acre Lifestyle Township',
      'Sky Deck & Wellness Terrace',
      'Climate Responsive Architecture',
      'Dedicated Co-working Atrium',
    ],
  },
  {
    slug: 'opti-grandeur',
    name: 'Opti Grandeur',
    location: 'Narsingi, Hyderabad',
    price: 'Starting from ₹98L',
    cashback: 'Assured 8% Savings',
    highlights: ['Riverfront Clubhouse', 'Biophilic Sky Bridge', 'Wellness Studio', 'Smart Home Automations'],
    shortDescription:
      'Premium lakeside towers optimised for natural light and Opti Realty signature cashback model.',
    imageUrl: '/images/Greenwood Heights/Greenwood_Hall.jpg',
  },
  {
    slug: 'opti-meadows',
    name: 'Opti Meadows',
    location: 'Medchal, Hyderabad',
    price: 'Starting from ₹76L',
    cashback: 'Assured 7% Savings',
    highlights: ['Lush Courtyards', 'Community Work Lounge', 'Learning Studio', 'Solar Enabled Blocks'],
    shortDescription:
      'Low-rise residences surrounded by curated greens and neighbourhood retail for everyday ease.',
    imageUrl: '/images/Greenwood Heights/Greenwood_Hall 2.jpg',
  },
];

export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}
