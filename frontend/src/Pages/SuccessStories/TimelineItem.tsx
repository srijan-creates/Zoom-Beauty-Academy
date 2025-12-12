import type { timelineData } from "../../constants/TimelineData";

const TimelineItem = ({
  item,
  visible,
}: {
  item: typeof timelineData[0];
  visible: boolean;
}) => {
  const { date, icon: Icon, title, subtitle, description } = item;

  return (
    <div
      className={`flex items-start gap-6 relative pl-8 transition-all duration-700 ease-out transform ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
      }`}
    >
      <div className="absolute -left-7 top-1 w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg">
        <Icon size={24} />
      </div>
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-sm opacity-70">
          {date} — <span className="italic">{subtitle}</span>
        </p>
        <p className="mt-2 text-gray-800">{description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;