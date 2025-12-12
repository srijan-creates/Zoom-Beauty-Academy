import { BiChevronRight } from "react-icons/bi";
import { CourseCardData } from "../../constants/CourseCardData";
import { useScrollAnimation } from "../../utils/animationHook";
import { Link } from "react-router-dom";

const Course = () => {
  const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="px-4 py-12 bg-gray-50">
      <div className="max-w-[1300px] mx-auto text-center font-display">
        <h2 className="text-4xl sm:text-5xl font-semibold leading-tight">
          Begin Your <span className="text-secondary">Learning Adventure</span>
        </h2>
        <p className="mt-4 text-base text-gray-700">
          Upgrade your skills in technology and finance with practical, career-focused online courses from industry experts.
        </p>
      </div>

      <div
        ref={ref}
        className={`max-w-[1300px] mx-auto mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ${
          animate ? "fade-in" : "fade-hidden"
        }`}
      >
        {CourseCardData.map((data) => (
          <article
            key={data.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 p-5 flex flex-col font-display"
            aria-labelledby={`course-title-${data.id}`}
          >
            <div className="flex items-center text-sm text-gray-600 mb-3 gap-2">
              <data.icon className="fill-secondary w-5 h-5" aria-hidden="true" />
              <span className="text-xs">{data.num}</span>
            </div>

            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <data.icon2 key={i} className="text-secondary w-4 h-4" aria-hidden="true" />
              ))}
            </div>

            <h3
              id={`course-title-${data.id}`}
              className="text-lg font-semibold text-gray-900 mb-2"
            >
              {data.title}
            </h3>
            <p className="text-sm text-gray-600">{data.description}</p>
          </article>
        ))}
        <div className="sm:col-span-full flex justify-center">
          <Link to="/courses" className="btn flex gap-1 items-center font-semibold">
            View Courses
            <BiChevronRight size={22} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Course;
