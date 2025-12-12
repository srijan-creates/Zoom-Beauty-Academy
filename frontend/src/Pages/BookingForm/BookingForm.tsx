import { useState } from "react";
import PageHero from "../../components/PageHero/PageHero";
import { CloudyImg } from "../../constants/images";
import api from "../../utils/axios";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bookDate: "",
    bookTime: "",
    people: 1,
    message: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const cleaned = value.replace(/[^\d+]/g, "");
    setFormData({ ...formData, phone: cleaned });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await api.post("/booking/create", formData);

      if (response.data.success) {
        setSuccess("Booking successful!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          bookDate: "",
          bookTime: "",
          people: 1,
          message: ""
        });
      } else {
        setError(response.data.message || "Booking failed");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Something went wrong");
    }
  };

  return (
    <>
    <PageHero title="Booking" subtitle="Form" backgroundImage={CloudyImg} />
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 max-w-2xl mx-auto mt-5">
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-semibold text-secondary leading-tight">
        Book Your Appointment
      </h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-600">
        Choose your date and time to book a session with us.
      </p>
      {error && <p className="text-red-500 text-center">{error}</p>}
      {success && <p className="text-green-500 text-center">{success}</p>}

      <form className="bg-gray-50 p-4 sm:p-5 md:p-6 lg:p-8 rounded-lg sm:rounded-xl space-y-4 sm:space-y-5 md:space-y-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="name" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Full Name*
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="email" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Email*
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="phone" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Phone Number*
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handlePhoneChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="date" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Booking Date*
          </label>
          <input
            id="date"
            name="bookDate"
            type="date"
            required
            value={formData.bookDate}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="time" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Time Slot*
          </label>
          <input
            id="time"
            name="bookTime"
            type="time"
            required
            value={formData.bookTime}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="people" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Number of People
          </label>
          <input
            id="people"
            name="people"
            type="number"
            min="1"
            placeholder="e.g. 2"
            value={formData.people}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-col gap-1 sm:gap-2">
          <label htmlFor="message" className="text-xs sm:text-sm md:text-base font-medium text-gray-700">
            Special Request / Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Any specific request or comment?"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 resize-vertical text-sm sm:text-base min-h-[100px] sm:min-h-[120px]"
          />
        </div>

        <button 
          type="submit" 
          className="btn"
        >
          Confirm Booking
        </button>
      </form>
    </div>
    </>
  );
};

export default BookingForm;
