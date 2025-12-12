import { About } from "../../constants";
import Academy from "./Academy";
import Mission from "./Mission";
import { CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";

const AboutPage = () => {
  return (
    <>
      <PageHero
        title="About"
        subtitle="Us"
        backgroundImage={CloudyImg}
      />
      <main className="max-w-[1300px] mx-auto px-4 sm:px-8 py-8">
        <About />
        <Mission />

        <div className="my-12 aspect-video rounded overflow-hidden shadow-lg">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/su_OP2OoLUM"
            title="Pov: you fell in love... (Nepali Lofi Songs playlist VOL.5)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
        <Academy />
      </main>
    </>
  );
};

export default AboutPage;
