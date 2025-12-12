import type { IconType } from "react-icons";
import { BiChevronRight } from "react-icons/bi";
import { head1, head2 } from "./images";

export interface BeautyData {
  id: number;
  title: string;
  description: string;
  book: string;
  icon: IconType;
  image: string;
}

export const BeautyServicesData: BeautyData[] = [
  {
    id: 1,
    title: "Hydra Facial",
    description:
      "Rejuvenate skin with Hydrafacial – deep cleanse, hydrate, and glow with this advanced skincare treatment!",
    book: "Book Now",
    icon: BiChevronRight,
    image: head1,
  },

  {
    id: 2,
    title: "Nano Plex",
    description:
      "Nano Plastia is a safe, chemical-free hair treatment that smooths, straightens, and adds shine.",
    book: "Book Now",
    icon: BiChevronRight,
    image: head2,
  },
];
