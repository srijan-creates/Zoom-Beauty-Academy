import { useEffect, useState } from "react";
import { timelineData } from "../../constants/TimelineData";
import TimelineItem from "./TimelineItem";

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    timelineData.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems((prev) => [...prev, index]);
      }, index * 300);
    });
  }, []);

  return (
    <section className="max-w-4xl mx-auto py-12 px-4 font-display">
      <h2 className="text-3xl font-bold mb-15 text-center">Our Journey</h2>

      <div className="space-y-10 border-l-4 border-secondary">
        {timelineData.map((item, index) => (
          <TimelineItem
            key={item.date}
            item={item}
            visible={visibleItems.includes(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Timeline;
