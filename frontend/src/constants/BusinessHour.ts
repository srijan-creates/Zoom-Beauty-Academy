
export interface BusinessHour {
  day: string;
  open: string;
  close: string;
}

export const businessHours: BusinessHour[] = [
  { day: "Monday", open: "07:00 AM", close: "07:00 PM" },
  { day: "Tuesday", open: "07:00 AM", close: "07:00 PM" },
  { day: "Wednesday", open: "07:00 AM", close: "07:00 PM" },
  { day: "Thursday", open: "07:00 AM", close: "07:00 PM" },
  { day: "Friday", open: "07:00 AM", close: "07:00 PM" },
  { day: "Saturday", open: "10:00 AM", close: "05:00 PM" },
  { day: "Sunday", open: "07:00 AM", close: "07:00 PM" },
];
