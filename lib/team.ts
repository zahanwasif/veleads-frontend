import { authors } from './authors';

// The people behind Veleads, shown on the homepage. Details come from each person's LinkedIn.
// Photos in public/team share one brand gradient background. image is optional:
// without one, the card shows the person's initials.
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  linkedin: string;
  image?: string;
};

export const team: TeamMember[] = [
  {
    name: authors['abdullah-liaqat'].name,
    role: 'Founder',
    bio: 'Builds the systems behind B2B pipeline: the outbound infrastructure, the data and the campaigns that book sales calls. Software engineer by background, computer science at LUMS.',
    linkedin: authors['abdullah-liaqat'].linkedin,
    image: '/team/abdullah-liaqat.jpg',
  },
  {
    name: 'Zahan Wasif',
    role: 'Co-founder, GTM Strategist',
    bio: 'Helps B2B founders turn outreach into sales calls. Five years as a full stack engineer before Veleads, computer science at LUMS.',
    linkedin: 'https://www.linkedin.com/in/zahan-wasif-a8b2b0203',
    image: '/team/zahan-wasif.jpg',
  },
];
