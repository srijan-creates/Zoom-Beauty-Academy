import { useScrollAnimation } from "../../utils/animationHook";
import ReviewSlider from "./ReviewSlider";

const Testimonials = () => {
      const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="w-full font-display py-12 sm:py-16 lg:py-20 bg-gray-100">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className={`flex flex-col justify-center items-center lg:flex-row lg:items-start gap-8 lg:gap-12`} >
          
          <div className={`mb-6 lg:mb-10 lg:flex-1 lg:max-w-md ${animate ? "left" : ""}`}>
            <h2 className="text-secondary font-semibold text-xl lg:text-2xl text-center lg:text-left mb-2">
              Testimonials
            </h2>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-snug text-center lg:text-left mb-4">
              Testimonials Satisfied Clients
            </h1>
            <p className="text-gray-700 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg text-center lg:text-left leading-relaxed">
              Zoom Beauty Academy is a premier training institution dedicated to empowering aspiring beauty professionals with the skills, knowledge, and confidence to thrive in the dynamic beauty industry.
            </p>
          </div>

          <div className={`lg:flex-1 w-full lg:max-w-2xl ${animate ? "right" : ""}`}>
            <ReviewSlider />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

