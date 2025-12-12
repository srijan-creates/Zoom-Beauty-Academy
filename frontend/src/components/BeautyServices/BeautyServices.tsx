import { BiChevronRight } from "react-icons/bi";
import { BeautyServicesData } from "../../constants/BeautyServicesData";
import { useScrollAnimation } from "../../utils/animationHook";
import { Link } from "react-router-dom";

const BeautyServices = () => {
  const [ref, animate] = useScrollAnimation<HTMLDivElement>();

  return (
    <div className="bg-gray-50">
      <section className="container font-display max-w-[1300px] mx-auto px-4 py-4">
        <header className="font-display flex flex-col items-center max-w-[700px] mx-auto text-center gap-4">
          <h2 className="text-secondary text-4xl sm:text-5xl font-semibold leading-snug">
            Exploring Our
            <br />
            <span className="text-primary">Premium Beauty Services</span>
          </h2>
          <p className="text-base text-gray-700 max-w-md">
            Explore top beauty services: skincare, makeup, hair, nails, and many
            more for a flawless, confident look.
          </p>
        </header>

        <div
          className={`grid gap-8 grid-cols-1 sm:grid-cols-2 max-w-[1300px] mx-auto py-12 ${
            animate ? "fade-in" : "fade-hidden"
          }`}
          ref={ref}
        >
          {BeautyServicesData.map(
            ({ id, image, title, description, book, icon: Icon }) => (
              <article
                key={id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
                aria-labelledby={`service-title-${id}`}
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3
                    id={`service-title-${id}`}
                    className="text-xl font-semibold mb-2"
                  >
                    {title}
                  </h3>
                  <p className="text-gray-600 flex-grow">{description}</p>
                  <Link to="/registration"
                    type="button"
                    className="mt-4 inline-flex items-center gap-2 text-secondary font-semibold hover:underline cursor-pointer"
                    aria-label={`Book ${title}`}
                  >
                    {book}
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          )}
        </div>
        <div className="flex justify-center">
          <Link to="/services" className="btn flex items-center gap-2">
            View Services <BiChevronRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BeautyServices;
