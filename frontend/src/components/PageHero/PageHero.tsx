import { Link } from "react-router-dom";
import type { IconType } from "react-icons";
import { BiChevronRight } from "react-icons/bi";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  showBreadcrumbs?: boolean;
  breadcrumbIcon?: IconType;
};

const PageHero = ({
  title,
  subtitle,
  backgroundImage,
  showBreadcrumbs = true,
  breadcrumbIcon: BreadcrumbIcon = BiChevronRight,
}: PageHeroProps) => {
  return (
    <div className="relative w-full h-[40vh] min-h-[300px] md:h-[50vh] max-h-[500px] overflow-hidden flex items-center justify-center bg-gray-900 shadow-md">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={backgroundImage}
          alt={`${title} Banner`}
          className="w-full h-full object-cover object-center opacity-60 transition-transform duration-1000 hover:scale-105"
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col gap-4 justify-center items-center text-white px-4 text-center max-w-4xl mx-auto animate-fadeIn">
        
        {/* Breadcrumb Navigation */}
        {showBreadcrumbs && (
          <nav className="flex items-center gap-2 text-sm md:text-base font-medium tracking-wide text-gray-300 uppercase mb-2">
            <Link 
                to="/" 
                className="hover:text-primary transition-colors duration-300 flex items-center gap-1"
            >
              Home
            </Link>
            <BreadcrumbIcon className="text-primary text-lg" />
            <span className="text-white">
              {title}
            </span>
          </nav>
        )}

        {/* Title & Subtitle */}
        <h1 className="flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-center font-bold tracking-tight">
          <span className="text-4xl md:text-6xl text-white drop-shadow-lg">{title}</span>
          {subtitle && (
            <>
              <span className="hidden md:inline text-primary text-4xl md:text-6xl">•</span>
              <span className="text-3xl md:text-5xl text-primary font-light">{subtitle}</span>
            </>
          )}
        </h1>
        
        {/* Decorative line */}
        <div className="w-24 h-1 bg-primary rounded-full mt-4" />
      </div>
    </div>
  );
};

export default PageHero;
