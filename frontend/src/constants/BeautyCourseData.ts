import { FaBookOpen, FaGlobe, FaMoneyBillWave, FaStar } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import type { IconType } from "react-icons";

interface CourseDataType {
  id: number;
  icon: IconType;
  title: string;
  price: string;
}

export const BeautyCourseData: CourseDataType[] = [
  {
    id: 1,
    icon: FaMoneyBillWave,
    title: "Course Price:",
    price: "NRP 80,000/-",
  },
  {
    id: 2,
    icon: IoMdTime,
    title: "Number of Sessions",
    price: "36 classes, 2 hr each, | Every Friday, Saturday, Sunday",
  },
  {
    id: 3,
    icon: FaBookOpen,
    title: "Lessons",
    price: "9 months",
  },
  {
    id: 4,
    icon: FaStar,
    title: "Mode of Delivery",
    price: "Physical",
  },
  {
    id: 5,
    icon: FaGlobe,
    title: "Language:",
    price: "Nepali, English",
  },
  {
    id: 6,
    icon: LiaCertificateSolid,
    title: "Certifications",
    price: "Physical",
  },
];
