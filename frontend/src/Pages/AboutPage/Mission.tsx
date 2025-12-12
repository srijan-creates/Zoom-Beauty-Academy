import { MissionImg } from "../../constants/images";
import { useScrollAnimation } from "../../utils/animationHook";
const Mission = () => {
  const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <span id="mission">
      <section className="w-full font-display py-12">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse gap-10 items-center">
            <div
              ref={ref}
              className={`w-full max-w-[200px] lg:max-w-[400px] aspect-[1/1] overflow-hidden ${
                animate ? "right" : ""
              }`}
            >
              <img
                src={MissionImg}
                alt="About Image"
                className="w-full h-full object-cover object-center rounded"
              />
            </div>

            <div
              className={`w-full lg:flex-1 flex flex-col gap-6 ${
                animate ? "left" : ""
              }`}
            >
              <span className="text-3xl lg:text-5xl font-semibold leading-snug text-center lg:text-left">
                <span className="text-secondary">Our Mission </span>
              </span>

              <div className="space-y-5 text-sm lg:text-base text-justify leading-relaxed text-black/90">
                <p>
                  <strong>Zoom Beauty Academy</strong> is committed to the
                  intellectual, creative, and professional growth of individuals
                  pursuing a career in the beauty and wellness industry. Our
                  goal is to inspire a lifelong passion for learning and to
                  empower a diverse group of students by combining practical
                  training, innovation, and hands-on experience in a dynamic and
                  supportive environment—shaping professionals who will redefine
                  standards and elevate the beauty industry. Towards this goal,
                  we at Zoom Beauty Academy are dedicated to excellence in
                  instruction, skill development, and service to both our
                  students and the wider community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </span>
  );
};

export default Mission;
