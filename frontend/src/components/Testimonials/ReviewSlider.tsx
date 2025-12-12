import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { TestimonialsData } from "../../constants/TestimonialsData";

function ReviewSlider() {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-[800px] mx-auto px-4">
      <div className="review-slider-container">
        <Slider {...settings}>
          {TestimonialsData.map((data) => {
            const Icon = data.icon;
            return (
              <div key={data.id} className="p-2 sm:p-4 h-full flex">
                <div className="bg-gray-50 hover:bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-4 sm:p-6 flex flex-col justify-between items-center text-center w-full min-h-[350px] sm:min-h-[380px]">
                  <img
                    src={data.image}
                    alt={data.author}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-3 sm:mb-4 object-cover shadow-md"
                  />
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800 leading-tight px-2">
                    {data.title}
                  </h3>
                  <div className="flex justify-center text-yellow-400 mb-3 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Icon key={i} className="w-4 h-4 sm:w-5 sm:h-5" />
                    ))}
                  </div>
                  <div className="w-full">
                    <p className="text-gray-700 italic mb-4 line-clamp-3 text-sm sm:text-base leading-relaxed">
                      "{data.content}"
                    </p>
                  </div>
                  <p className="font-medium text-gray-900 text-sm sm:text-base mt-auto">
                    - {data.author}
                  </p>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
}

export default ReviewSlider;
