export const formatConsultationTime = (time: string): string => {
  const timeMap: Record<string, string> = {
    "09:00": "9:00 AM",
    "10:00": "10:00 AM",
    "11:00": "11:00 AM",
    "12:00": "12:00 PM",
    "13:00": "1:00 PM",
    "14:00": "2:00 PM",
    "15:00": "3:00 PM",
    "16:00": "4:00 PM",
    "17:00": "5:00 PM"
  };
  
  return timeMap[time] || time;
};

export const getAvailableTimeSlots = () => [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" }
];

export const formatConsultationDateTime = (date: Date | null, time: string): string => {
  if (!date) return 'Select Date & Time';
  
  const formattedDate = date.toLocaleDateString();
  const formattedTime = formatConsultationTime(time);
  
  return `${formattedDate} at ${formattedTime}`;
}; 