import { CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import Form from "./Form";
import Detail from "./Detail";
import Hour from "./Hour";

const Contact = () => {
  return (
    <>
      <PageHero title="Contact" subtitle="Us" backgroundImage={CloudyImg} />
      <div className="max-w-[1300px] mx-auto px-4 py-8 sm:py-10 md:py-12 font-display">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          <Form/>
          <Detail/>
        </div>
        <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          <Hour/>
        </div>
      </div>
    </>
  );
};

export default Contact;