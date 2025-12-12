import SliderAwards from "../Awards/SliderAwards";

const StudentsAchievement = () => {
  return (
    <section className="w-full bg-white py-12 font-display">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary">
            Students’ Achievement
          </h2>
          <p className="mt-4 text-gray-600 text-sm md:text-base max-w-3xl mx-auto">
            From classroom to career! Celebrating the success of our Zoom Beauty
            students — your journey has just begun.
          </p>
        </div>

        <SliderAwards />
      </div>
    </section>
  );
};

export default StudentsAchievement;
