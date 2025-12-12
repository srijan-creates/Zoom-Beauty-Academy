import CountUpDiv from "./CountUpDiv";
import FadeSlider from "./FadeSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useScrollAnimation } from "../../utils/animationHook";
import { Link } from "react-router-dom";

const Hero = () => {
  const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <>
<section className="relative w-full font-display h-[500px] md:h-[650px] lg:h-screen overflow-hidden">
  <div className="absolute top-0 left-0 w-full h-full z-0">
    <FadeSlider />
  </div>

  <div className="relative z-10 w-full h-full overflow-hidden mt-25 xl:mt-0">
    <div
      ref={ref}
      className={`flex flex-col justify-center items-start h-full max-w-[1300px] mx-auto px-4 ${animate ? "left" : ""}`}
    >
      <h1 className="text-black text-xl sm:text-2xl font-medium md:text-white">
        Nationally Certified Beauty Academy
      </h1>
      <p className="text-2xl sm:text-3xl md:text-4xl text-secondary mt-2 font-semibold">
        Best Beauty Academy in Nepal
      </p>
      <Link to="/success-stories" className="btn text-sm mt-4">Our Success Stories</Link>
    </div>
  </div>
</section>

<section className="lg:mt-10">
  <CountUpDiv />
</section>

    </>
  );
};

export default Hero;
