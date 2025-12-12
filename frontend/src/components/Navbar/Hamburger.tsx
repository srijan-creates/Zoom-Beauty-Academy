import { useState, useEffect } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import { Navlinks } from "../../constants/Navlinks";
import { Link, useLocation } from "react-router-dom";
import { logo1 } from "../../constants/images";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Hamburger = () => {
  const [show, setShow] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflowY = show ? "hidden" : "";
    return () => {
      document.body.style.overflowY = "";
    };
  }, [show]);

  const closeMenu = () => {
    setShow(false);
    setExpandedId(null); 
  };

  const toggleExpand = (id: number, hasDropdown: boolean) => {
    if (!hasDropdown) {
      closeMenu();
      return;
    }
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="relative z-50">
      <HiOutlineMenuAlt3 
        className="cursor-pointer text-black"
        size={30}
        onClick={() => setShow(true)}
      />
      <div
        className={`fixed inset-0 bg-white text-black z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          show ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-secondary/20">
          <Link to="/" onClick={closeMenu}>
            <img
              src={logo1}
              alt="Logo"
              className="w-[60px] h-[60px] object-contain"
            />
          </Link>
          <button onClick={closeMenu} aria-label="Close menu">
            <IoMdClose size={30} className="text-secondary" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {Navlinks.map((data) => {
            const hasDropdown = !!data.icon;
            const isActive = location.pathname === data.link;

            return (
              <div key={data.id} className="border-b border-secondary/20 pb-2">
                <div
                  onClick={() => toggleExpand(data.id, hasDropdown)}
                  className={`flex items-center justify-between py-3 cursor-pointer w-full ${
                    isActive ? "bg-white text-secondary px-2 rounded" : ""
                  }`}
                >
                  {hasDropdown ? (
                    <span>{data.name}</span>
                  ) : (
                    <Link
                      to={data.link}
                      className="w-full block"
                      onClick={closeMenu}
                    >
                      {data.name}
                    </Link>
                  )}
                  {hasDropdown && (
                    <span className="text-sm">
                      {expandedId === data.id ? (
                        <BiChevronUp />
                      ) : (
                        <BiChevronDown />
                      )}
                    </span>
                  )}
                </div>
                {hasDropdown && expandedId === data.id && (
                  <div className="pl-4 pt-1">
                    <Link
                      to="/full-beauty-course"
                      onClick={closeMenu}
                      className="block py-2 hover:text-secondary transition-colors duration-200"
                    >
                      Full Beauty
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
          <div className="flex items-center justify-around">
            <div className="flex gap-4 text-2xl mt-6">
              <a
                href="https://www.facebook.com/ZoomBeautyAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-primary"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/ZoomBeautyAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-primary"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/ZoomBeautyAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-primary"
              >
                <FaYoutube />
              </a>
            </div>
            <Link
              to="/login"
              className="btn mt-6 w-fit block"
              onClick={closeMenu}
            >
              Login
            </Link>
          </div>
        </div>
        <div className="border-t border-secondary/20 px-4 py-3 text-center text-sm text-black/60">
          &copy; {new Date().getFullYear()} Zoom Beauty Academy. All Rights
          Reserved.
        </div>
      </div>
    </div>
  );
};

export default Hamburger;
