import type { IconType } from "react-icons";
import { FaStar, FaUser } from "react-icons/fa";


type CourseDataType = {
    id:number,
    icon: IconType,
    icon2: IconType,
    num: string,
    title: string,
    description: string
}

export const CourseCardData : CourseDataType[] = [

    {
        id:1,
        icon: FaUser,
        icon2: FaStar,
        num: "100K+ Students",
        title: "Full Beauty Course",
        description: "Learn everything from skincare, makeup, hair styling to nail art in our full beauty course perfect for beginners & pros aiming for a top beauty career.",
    },

    {
        id:2,
        icon: FaUser,
        icon2: FaStar,
        num: "50K+ Students",
        title: "Combo Course",
        description: "Get the ultimate beauty combo! Master makeup, hair, skincare & nails in one complete  course perfect for launching your career in the beauty industry.",
    },

    {
        id: 3,
        icon: FaUser,
        icon2: FaStar,
        num: "100K+ Students",
        title: "Nail Course",
        description: "Learn nail art, extensions, gel, acrylic, manicures & pedicures in our expert Nail Course. Perfect for beginners & pros to shine in the nail industry!"
    }
]