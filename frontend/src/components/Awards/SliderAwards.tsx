import Slider from "react-slick";
import {
  AwardsImg1,
  AwardsImg2,
  AwardsImg3,
  AwardsImg4,
  AwardsImg5,
} from "../../constants/images";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderAwards = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: false,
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
  const images = [AwardsImg1, AwardsImg2, AwardsImg3, AwardsImg4, AwardsImg5];
  return (
    <div className="overflow-hidden ">
      <Slider {...settings}>
  {images.map((img, index) => (
    <div key={index} className="px-2">
      <img
        src={img}
        alt={`Award ${index + 1}`}
        className="w-full h-[300px] sm:h-[400px] object-cover object-center"
        loading="lazy"
      />
    </div>
  ))}
</Slider>

    </div>
  );
};

export default SliderAwards;
