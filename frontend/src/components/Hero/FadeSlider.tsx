import Slider from "react-slick";
import { video1, video2, video3, video4 } from "../../constants/videos";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function FadeSlider() {
  const settings = {
    dots: false,
    fade: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    waitForAnimate: true,
    arrows: false,
  };

  const videos = [video1, video2, video3, video4];

  return (
    <div className="w-full h-full overflow-hidden">
      <Slider {...settings}>
        {videos.map((video, key) => (
          <div key={key} className="w-full h-full">
            <video
              src={video}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default FadeSlider;
