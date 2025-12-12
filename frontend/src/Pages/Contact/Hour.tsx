import { businessHours } from "../../constants/BusinessHour";

const Hour = () => {
  return (
    <div className="font-display w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
        {businessHours.map(({ day, open, close }, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[200px_1fr] items-center bg-white border-b border-black/10 last:border-b-0 py-3 sm:py-4 md:py-5 lg:py-6 px-4 sm:px-6 lg:px-8 hover:bg-gray-50/50 transition-colors duration-200"
          >
            <div className="font-medium text-gray-800 text-base sm:text-lg md:text-xl lg:text-2xl mb-1 sm:mb-0">
              {day}
            </div>
            <div className="flex items-center justify-start sm:justify-end space-x-1 sm:space-x-2 text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl">
              <span className="font-medium">{open}</span>
              {close && <span className="text-gray-400">—</span>}
              {close && <span className="font-medium">{close}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hour;