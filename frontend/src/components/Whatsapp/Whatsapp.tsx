import { FaWhatsapp } from "react-icons/fa";

const Whatsapp = () => {
  const handleClick = () => {
    window.open("https://web.whatsapp.com/", "_blank");
  };
  return (
    <div 
      className="fixed bottom-2 right-2 lg:bottom-10 lg:right-10 z-49 cursor-pointer bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition text-xl lg:text-2xl"
      onClick={handleClick}
    >
      <FaWhatsapp />
    </div>
  );
};

export default Whatsapp;
