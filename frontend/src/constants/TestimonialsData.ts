import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa";
import { head1, head2, head3 } from "./images";

type Testimonial = {
  id: number;
  title: string;
  icon: IconType;
  content: string;
  author: string;
  image: string;
};

export const TestimonialsData: Testimonial[] = [
  {
    id: 1,
    title: "Simply The Best",
    icon: FaStar,
    content: "Zoom Beauty Academy provided me with the best training I've ever received. The instructors are knowledgeable and supportive!",
    author: "Emily R.",
    image: head1,
  },
  {
    id: 2,
    title: "Life-Changing Experience",
    icon: FaStar,
    content: "Thanks to Zoom Beauty Academy, I launched my own beauty business confidently. Highly recommend their courses!",
    author: "Sophia L.",
    image: head2,
  },
  {
    id: 3,
    title: "Professional & Friendly",
    icon: FaStar,
    content: "The environment at Zoom Beauty Academy is both professional and welcoming. I learned practical skills that I use daily.",
    author: "Maya K.",
    image: head3,
  },
  {
    id: 4,
    title: "Excellent Support",
    icon: FaStar,
    content: "The trainers go above and beyond to help you succeed. The curriculum is comprehensive and up-to-date.",
    author: "Jessica W.",
    image: head1,
  }
];
