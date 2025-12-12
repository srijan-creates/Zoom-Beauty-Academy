import type { IconType } from "react-icons";
import { BiChevronDown } from "react-icons/bi";

type Navitem = {
  id: number;
  name: string;
  icon?: IconType;
  link: string;
};

export const Navlinks: Navitem[] = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 2,
    name: "About",
    link: "/about",
  },
  {
    id: 3,
    name: "Courses",
    icon: BiChevronDown,
    link: "/courses",
  },
  {
    id: 4,
    name: "Services",
    link: "/services",
  },
  {
    id: 5,
    name: "Branch",
    link: "/branch",
  },
  {
    id: 6,
    name: "Blog",
    link: "/blog",
  },
  {
    id: 7,
    name: "Gallery",
    link: "/gallery",
  },
  {
    id: 8,
    name: "Contact",
    link: "/contact",
  },
];
