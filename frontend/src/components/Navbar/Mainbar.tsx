import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { logo1 } from "../../constants/images";
import { Navlinks } from "../../constants/Navlinks";
import Hamburger from "./Hamburger";

const Mainbar = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const location = useLocation();

  return (
    <div className="bg-white w-full fixed lg:static top-0 left-0 z-50 shadow-sm lg:shadow-none">
      <div className="max-w-[1300px] mx-auto px-4 font-display overflow-x-hidden">
        <div className="flex justify-between items-center xl:py-9 sm:py-0">
          <Link to="/" className="w-[70px] h-[70px] cursor-pointer flex-shrink-0">
            <img
              src={logo1}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </Link>

          <div className="hidden lg:flex gap-4 items-center">
            {Navlinks.map((data) => {
              const isActive = location.pathname === data.link;

              return (
                <div
                  key={data.id}
                  className="relative"
                  onMouseEnter={() => data.icon && setActiveItem(data.id)}
                  onMouseLeave={() => setActiveItem(null)}
                >
                  <Link to={data.link}>
                    <span
                      className={`inline-flex flex-col items-center gap-0.5 px-3 py-1 rounded-md transition-all duration-200 cursor-pointer group ${
                        isActive
                          ? "text-primary bg-white"
                          : "hover:text-primary hover:bg-white"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        {data.name}
                        {data.icon && <data.icon className="text-sm" />}
                      </span>
                      <span
                        className={`h-[2px] bg-primary transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      ></span>
                    </span>
                  </Link>

                  {data.icon && activeItem === data.id && (
                    <Link
                      to="/full-beauty-course"
                      className="absolute top-full left-0 bg-white text-black shadow-md rounded-md p-4 min-w-[150px] z-10 hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
                    >
                      <p className="text-sm">Full Beauty</p>
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          <div className="block lg:hidden">
            <Hamburger />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mainbar;
