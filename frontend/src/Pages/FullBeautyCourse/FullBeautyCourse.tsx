import { Link } from "react-router-dom";
import { BeautyCourseData } from "../../constants/BeautyCourseData";
import { aboutImg, CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import Accordion from "./Accordion";

const description = (
  <>
    <strong>Full Beauty Course</strong> at <strong>Zoom Beauty Academy</strong> is a comprehensive program
    designed for individuals who want to master the core disciplines of the beauty industry.
    Whether you’re beginning your career or looking to expand your skill set,
    this all-inclusive course offers the perfect foundation for success.
  </>
);

const benefits = [
  "All-in-One Training",
  "Hands-On Experience",
  "Industry-Recognized Certification",
  "Career-Ready Skills",
  "Creative Freedom & Expression",
  "Business & Client Management Guidance",
  "Expert Instructors",
];

const FullBeautyCourse = () => {
  return (
    <>
      <PageHero title="Full" subtitle="Beauty" backgroundImage={CloudyImg} />

      <main className="max-w-[1300px] mx-auto px-4 sm:px-8 py-12 font-display">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <section>
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              Full Beauty Course in Nepal
            </h2>

            <p className="text-base text-black/60 leading-relaxed mb-4">{description}</p>

            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-secondary">Benefits</h3>
            <ul className="list-disc list-inside text-black space-y-1 text-sm md:text-base">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </section>

          <aside className="lg:row-span-2 space-y-6 bg-gray-100  p-4 rounded-md shadow-md">
            <div className="w-full rounded overflow-hidden">
              <img src={aboutImg} alt="About Course" className="w-full h-auto object-cover" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-secondary mb-4">Course Details:</h2>

              <div className="space-y-4">
                {BeautyCourseData.map(({ id, icon: Icon, title, price }) => (
                  <div
                    key={id}
                    className="flex items-start gap-4 border-b border-black/20 pb-2"
                  >
                    <Icon className="text-xl text-primary mt-1" />
                    <div>
                      <p className="text-base font-medium text-black">{title}</p>
                      <p className="text-sm text-black/70">{price}</p>
                    </div>
                  </div>
                ))}
              </div>
                  <Link to="/registration" target="_blank">
              <button className="mt-6 btn">Enroll Now</button>
                  </Link>
            </div>
          </aside>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-secondary mb-2">Course Module</h2>
            <p className="text-black/70 mb-4">Full Beauty Course Details</p>
            <Accordion />
          </section>
        </div>
      </main>
    </>
  );
};

export default FullBeautyCourse;
