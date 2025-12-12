import SliderAwards from "./SliderAwards";


const Accreditation = () => {


  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="text-center mb-8 font-display">
          <h2 className="text-3xl md:text-4xl font-semibold text-secondary">
            Accreditation & Awards
          </h2>
          <p className="text-gray-700 mt-2 text-sm md:text-base max-w-xl mx-auto">
            Zoom Beauty Academy earns prestigious recognition for excellence in beauty education.
          </p>
        </div>

        <SliderAwards/>
      </div>
    </div>
  );
};

export default Accreditation;
