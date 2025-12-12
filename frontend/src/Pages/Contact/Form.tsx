import { useState } from "react";

const Form = () => {
  const API_URL = `${import.meta.env.VITE_API_URL}/users/contact`;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^\d+]/g, "");
    setFormData({ ...formData, phone: cleaned });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setError(data.message || "Failed to send message");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-semibold text-secondary leading-tight">
        Get in touch with us!
      </h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-600">
        Head Office, Tinkune
      </p>

      {error && <p className="text-red-500 text-center">{error}</p>}
      {success && <p className="text-green-500 text-center">{success}</p>}

      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 p-4 sm:p-5 md:p-6 lg:p-8 rounded-lg sm:rounded-xl space-y-4 sm:space-y-5 md:space-y-6"
      >
        {/* Name */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <label
            htmlFor="name"
            className="text-xs sm:text-sm md:text-base font-medium text-gray-700"
          >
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

        {/* Email */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <label
            htmlFor="email"
            className="text-xs sm:text-sm md:text-base font-medium text-gray-700"
          >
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

        {/* Phone */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <label
            htmlFor="phone"
            className="text-xs sm:text-sm md:text-base font-medium text-gray-700"
          >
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

        {/* Message */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <label
            htmlFor="message"
            className="text-xs sm:text-sm md:text-base font-medium text-gray-700"
          >
            Comment or Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="p-2 sm:p-3 md:p-4 rounded-md sm:rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 resize-vertical text-sm sm:text-base min-h-[100px] sm:min-h-[120px]"
          />
        </div>

        <button type="submit" className="btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
