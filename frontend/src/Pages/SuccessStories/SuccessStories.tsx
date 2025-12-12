import { CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import Timeline from "./Timeline";

const SuccessStories = () => {
  return (
    <>
      <PageHero title="Success" subtitle="Stories" backgroundImage={CloudyImg} />

      <section className="w-full font-display py-12">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="space-y-6">
            <h2 className="text-secondary font-semibold text-3xl text-center lg:text-4xl">
              Exploring Our Stories
            </h2>

            <p className="text-sm text-center lg:text-base text-black/60">
              See our success stories and become our member
            </p>

            <Timeline />
          </div>
        </div>
      </section>
    </>
  );
};

export default SuccessStories;
