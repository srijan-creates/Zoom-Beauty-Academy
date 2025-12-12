import PageHero from "../../components/PageHero/PageHero";
import { BranchData } from "../../constants/BranchData";
import { FaPhone, FaEnvelope } from "react-icons/fa";
import { CloudyImg } from "../../constants/images";

const Branch = () => {
  return (
    <section className="w-full font-display">
      <PageHero
      title="Our"
      subtitle="Branches"
      backgroundImage={CloudyImg}
      />
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="flex flex-col gap-10 py-8 lg:py-16">
          {BranchData.map((data) => (
            <article
              key={data.id}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-6 md:items-center"
              aria-label={`Branch in ${data.city}`}
            >
              <div className="flex-shrink-0">
                <data.icon size={48} className="text-secondary" />
              </div>

              <div className="flex-1 space-y-3 text-sm lg:text-base">
                <h3 className="text-2xl font-semibold text-black">{data.city}</h3>
                <address className="not-italic text-black/80">{data.address}</address>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 text-black/70">
                  <div className="flex items-center gap-2">
                    <FaPhone aria-hidden="true" />
                    <a href={`tel:${data.phone}`} className="hover:underline">
                      {data.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEnvelope aria-hidden="true" />
                    <a href={`mailto:${data.email}`} className="hover:underline">
                      {data.email}
                    </a>
                  </div>
                </div>

                <p className="text-black/60 leading-relaxed mt-2">{data.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branch;
