import { FaMapMarkerAlt } from "react-icons/fa";
import type { IconType } from "react-icons";

export interface BranchInfo {
  id: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  description: string;
  icon: IconType;
}

export const BranchData: BranchInfo[] = [
  {
    id: "kathmandu",
    city: "Kathmandu",
    address: "Tinkune, Kathmandu, Nepal",
    phone: "+977 1 4223344",
    email: "kathmandu@zoombeautyacademy.com",
    description:
      "Our Kathmandu branch is the flagship academy offering comprehensive bridal makeup and skincare courses with expert trainers.",
    icon: FaMapMarkerAlt,
  },
  {
    id: "pokhara",
    city: "Pokhara",
    address: "Lakeside Road, Pokhara, Nepal",
    phone: "+977 61 555678",
    email: "pokhara@zoombeautyacademy.com",
    description:
      "Located near Phewa Lake, Pokhara branch offers hands-on workshops and weekend courses tailored for local beauty enthusiasts.",
    icon: FaMapMarkerAlt,
  },
  {
    id: "biratnagar",
    city: "Biratnagar",
    address: "Kamaladi, Biratnagar, Nepal",
    phone: "+977 21 444789",
    email: "biratnagar@zoombeautyacademy.com",
    description:
      "Biratnagar branch specializes in professional certification programs and continuing education for local beauty professionals.",
    icon: FaMapMarkerAlt,
  },
  {
    id: "bharatpur",
    city: "Bharatpur",
    address: "Chitwan Chowk, Bharatpur, Nepal",
    phone: "+977 56 333222",
    email: "bharatpur@zoombeautyacademy.com",
    description:
      "Our Bharatpur branch focuses on skincare and facial treatment courses with practical, live demonstrations.",
    icon: FaMapMarkerAlt,
  },
];
