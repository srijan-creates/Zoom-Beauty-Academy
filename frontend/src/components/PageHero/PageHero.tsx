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
    <div className="relative w-full h-72 overflow-hidden">
      <img
        src={backgroundImage}
        alt={`${title} Banner`}
        className="w-full h-full object-cover object-center brightness-50 opacity-40"
      />

      <div className="absolute inset-0 flex flex-col gap-4 justify-center items-center text-white px-4 text-center">
        <h1 className="text-4xl font-bold">
          <span className="text-secondary text-5xl">{title}</span>{" "}
          {subtitle && <span className="text-primary text-5xl">{subtitle}</span>}
        </h1>

        {showBreadcrumbs && (
          <nav className="flex items-center gap-1 mt-2 text-xl">
            <Link to="/" className="hover:underline text-secondary">
              Home
            </Link>
            <BreadcrumbIcon className="text-white/80" />
            <span>
              {title} {subtitle}
            </span>
          </nav>
        )}
      </div>
    </div>
  );
};

export default PageHero;
