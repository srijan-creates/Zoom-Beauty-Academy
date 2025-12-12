import { WhyData } from "../../constants/WhyData";
import Academy from "../AboutPage/Academy";

const WhyZoomBeautyAcademy = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Academy/>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {WhyData.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
              style={{ willChange: "transform" }}
            >
              <div className="flex justify-center">
                <Icon className="text-primary text-4xl mb-4" />
              </div>
              <h3 className="text-2xl font-semibold mt-4 mb-3">{title}</h3>
              <p className="text-gray-700 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyZoomBeautyAcademy;
