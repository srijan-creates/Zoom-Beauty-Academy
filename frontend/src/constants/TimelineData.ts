import type { IconType } from 'react-icons';
import { FaGlobe } from 'react-icons/fa';
import { MdWork } from 'react-icons/md';

export interface TimelineItem {
  date: string;
  title: string;
  subtitle: string;
  description: string;
  icon: IconType;
}

export const timelineData: TimelineItem[] = [
  {
    date: '2025 - Present',
    title: 'Advanced Bridal Makeup Certification',
    subtitle: 'Zoom Beauty Academy',
    description:
      'Launched a hands-on bridal makeup certification program with live Zoom sessions and a digital portfolio.',
    icon: MdWork,
  },
  {
    date: '2024',
    title: '1,000+ Graduates Milestone',
    subtitle: 'Online Global Community',
    description:
      'Celebrated over 1,000 certified students from across 20+ countries via Zoom-based training.',
    icon: FaGlobe,
  },
  {
    date: '2023',
    title: 'Skin Care & Facial Treatment Workshop',
    subtitle: 'Live Virtual Course',
    description:
      'Introduced live skincare routines, product selection tips, and techniques via HD Zoom classes.',
    icon: MdWork,
  },
  {
    date: '2022',
    title: 'Instagram Live Masterclasses',
    subtitle: '@zoombeautyacademy',
    description:
      'Hosted free monthly beauty tutorials and Q&As using Zoom and Instagram Live for wider reach.',
    icon: FaGlobe,
  },
  {
    date: '2021',
    title: 'Launch of Zoom Beauty Academy',
    subtitle: 'Virtual Launch Event',
    description:
      'Founded during the rise of online learning to provide certified, professional beauty education remotely.',
    icon: MdWork,
  },
];
