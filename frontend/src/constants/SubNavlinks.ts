import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import type { IconType } from "react-icons";

type SubNavItem = {
  id: number;
  icon: IconType;
  name: string;
};



export const SubNavPhone: SubNavItem[] = [
  {
    id: 1,
    icon: FaPhoneAlt,
    name: "+977-9851031053",
  },
  {
    id: 2,
    icon: FaPhoneAlt,
    name: "+977-9851166850",
  },
];



export const SubNavMail: SubNavItem[] = [
  {
    id: 1,
    icon: IoMdMail,
    name: "info@zoombeautyacademy.com",
  },
];
