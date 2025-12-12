import { FaPhoneAlt } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import { PiMapPinFill } from "react-icons/pi"

const Detail = () => {
  return (
    <div className="space-y-6 sm:space-y-7 md:space-y-8">
      <div className="space-y-4 sm:space-y-5 md:space-y-6">
        <div className="flex items-start gap-3 sm:gap-4 md:gap-5 p-3 sm:p-4 rounded-lg sm:rounded-xl hover:bg-gray-50/80 transition-colors duration-200 group">
          <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-200">
            <MdEmail className="text-primary text-lg sm:text-xl md:text-2xl" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
              Office Email
            </h3>
            <a 
              href="mailto:info@zoombeautyacademy.com" 
              className="text-blue-600 hover:text-blue-700 underline decoration-2 underline-offset-2 hover:decoration-blue-700 transition-all duration-200 text-sm sm:text-base md:text-lg break-all sm:break-normal"
            >
              info@zoombeautyacademy.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3 sm:gap-4 md:gap-5 p-3 sm:p-4 rounded-lg sm:rounded-xl hover:bg-gray-50/80 transition-colors duration-200 group">
          <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-200">
            <FaPhoneAlt className="text-primary text-lg sm:text-xl md:text-2xl" />
          </div>
          <div className="flex-1">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
              Office Phone
            </h3>
            <a 
              href="tel:014111778" 
              className="text-blue-600 hover:text-blue-700 underline decoration-2 underline-offset-2 hover:decoration-blue-700 transition-all duration-200 text-sm sm:text-base md:text-lg font-medium"
            >
              01-4111778
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3 sm:gap-4 md:gap-5 p-3 sm:p-4 rounded-lg sm:rounded-xl hover:bg-gray-50/80 transition-colors duration-200 group">
          <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-200">
            <PiMapPinFill className="text-primary text-lg sm:text-xl md:text-2xl" />
          </div>
          <div className="flex-1">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
              Office Address
            </h3>
            <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
              <p className="font-medium">Tinkune</p>
              <p>Shree Raj Bhawan, Kathmandu</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 relative rounded-lg sm:rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51409.12999489446!2d85.30894922175474!3d27.697628673926832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1900250768ad%3A0x36a3bc9abda178ce!2sClouds%20Nepal%20Web%20Pvt%20Ltd!5e0!3m2!1sne!2snp!4v1754279844640!5m2!1sne!2snp"
          className="absolute inset-0 w-full h-full border-none"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Zoom Beauty Academy Location"
          allowFullScreen
        />
      </div>
    </div>
  )
}

export default Detail