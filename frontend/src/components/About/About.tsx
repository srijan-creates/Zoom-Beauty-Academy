import { aboutImg } from "../../constants/images";
import { useScrollAnimation } from "../../utils/animationHook";

const About = () => {
  const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="w-full font-display py-12">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          
          <div
            ref={ref}
            className={`w-full max-w-[600px] lg:max-w-[700px] aspect-[1/1] overflow-hidden ${
              animate ? "left" : ""
            }`}
          >
            <img
              src={aboutImg}
              alt="About Image"
              className="w-full h-full object-cover object-center rounded"
            />
          </div>

          <div
            className={`w-full lg:flex-1 flex flex-col gap-6 ${
              animate ? "right" : ""
            }`}
          >
            <h2 className="text-secondary font-semibold text-xl lg:text-2xl text-center lg:text-left">
              About Us
            </h2>

            <span className="text-3xl lg:text-5xl font-semibold leading-snug text-center lg:text-left">
  <span className="text-secondary">Leading </span>
  <span className="text-primary">Beauty Academy</span>
</span>


            <div className="space-y-5 text-sm lg:text-base text-justify leading-relaxed text-black/90">
              <p>
                <strong>Zoom Beauty Academy</strong> is a premier training
                institution dedicated to empowering aspiring beauty professionals
                with the skills, knowledge, and confidence to thrive in the dynamic
                beauty industry. We offer expert-led courses in cosmetology,
                skincare, makeup artistry, nail technology, lash extensions, and more.
              </p>

              <p>
                Founded on a passion for excellence and a commitment to student success,
                Zoom Beauty Academy combines hands-on training with
                industry-recognized certification programs. Our curriculum keeps pace
                with evolving trends while ensuring mastery of essential skills.
              </p>

              <p>
                At Zoom Beauty Academy, we believe education should be transformative.
                That’s why we offer small class sizes, personalized instruction, and a
                supportive learning environment. Whether you’re starting your first
                career or expanding your beauty expertise, we’re here to help you shine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
