import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { CounterData } from "../../constants/CounterData";

interface CountupItem {
  id: number;
  num: string;
  p: string;
}

const CountUpDiv: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.4,
  });

  const [start, setStart] = useState(false);

  useEffect(() => {
    setStart(inView);
  }, [inView]);

  const splitNumAndSymbol = (str: string): [number, string] => {
    const match = str.match(/^(\d+)(.*)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      const symbol = match[2];
      return [num, symbol];
    }
    return [0, ""];
  };

  return (
    <div
      ref={ref}
      className="font-display text-white max-w-[1300px] mx-auto px-4 mt-10"
    >
      <div className="bg-secondary py-8 px-6 rounded-2xl shadow-lg">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {CounterData.map((item: CountupItem) => {
            const [number, symbol] = splitNumAndSymbol(item.num);
            return (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <span className="text-3xl sm:text-4xl font-bold">
                  {start ? (
                    <>
                      <CountUp start={0} end={number} duration={2} />
                      {symbol}
                    </>
                  ) : (
                    <>0{symbol}</>
                  )}
                </span>
                <span className="text-sm sm:text-base mt-1">{item.p}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CountUpDiv;
