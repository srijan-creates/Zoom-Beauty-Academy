import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  AffilateImg1,
  AffilateImg2,
  AffilateImg3,
  AffilateImg4,
  AffilateImg5,
} from "../../constants/images";

const Affiliation = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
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

  const images = [
    AffilateImg1,
    AffilateImg2,
    AffilateImg3,
    AffilateImg4,
    AffilateImg5,
  ];

  return (
    <section className="w-full bg-white py-12 font-display">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="text-center mb-10">
          <p className=" font-semibold text-sm uppercase">
            Partnership with international and national brands
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">
            Our Affiliations
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-sm md:text-base">
            Zoom Beauty Academy is proud to be affiliated with world-leading
            international brands in the industry. We stay well-informed on the
            latest trends & innovations and continually strive to exceed
            standards not just nationally, but globally.
          </p>
        </div>

        <div className="overflow-hidden">
          <Slider {...settings}>
            {images.map((img, index) => (
              <div key={index} className="px-2">
                <img
                  src={img}
                  alt={`Affiliate Partner ${index + 1}`}
                  className="w-full h-[300px] sm:h-[350px] object-cover rounded"
                  loading="lazy"
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Affiliation;
