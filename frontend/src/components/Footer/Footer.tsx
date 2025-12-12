import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { logo1 } from "../../constants/images";
import { Footerlinks } from "../../constants/Footerlinks";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* ... (keep existing content inside footer) ... */}
      <div className="max-w-[1300px] mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
        <div className="w-full sm:w-[220px] flex flex-col gap-4">
          <div className="w-24 h-24 overflow-hidden">
            <img
              src={logo1}
              alt="Zoom Beauty Academy Logo"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <p className="text-sm text-white/80">
            Best Beauty Academy in Nepal,
          </p>
          <p className="font-medium text-sm text-white/90">
            Zoom Beauty Academy based in Kathmandu, Nepal
          </p>
          <div className="flex gap-4 mt-2 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              aria-label="Facebook"
              className="hover:text-secondary"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              aria-label="Instagram"
              className="hover:text-secondary"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              aria-label="YouTube"
              className="hover:text-secondary"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="w-full sm:w-[160px]">
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {Footerlinks.QuickLinks.map((data) => (
              <li key={data.id}>
                <Link
                  to={data.link}
                  className="hover:text-secondary transition-colors"
                >
                  {data.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full sm:w-[200px]">
          <h3 className="font-semibold text-lg mb-3">About Us</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {Footerlinks.AboutUs.map((data) => (
              <li key={data.id}>
                <Link
                  to={data.link}
                  className="hover:text-secondary transition-colors"
                >
                  {data.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full sm:w-[200px]">
          <h3 className="font-semibold text-lg mb-3">Support</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {Footerlinks.Support.map((data) => (
              <li key={data.id}>
                <Link
                  to={data.link}
                  className="hover:text-secondary transition-colors"
                >
                  {data.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full sm:w-[260px]">
          <h3 className="font-semibold text-lg mb-3">Our Location</h3>
          <div className="w-full h-40 bg-gray-800 rounded overflow-hidden relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51409.12999489446!2d85.30894922175474!3d27.697628673926832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1900250768ad%3A0x36a3bc9abda178ce!2sClouds%20Nepal%20Web%20Pvt%20Ltd!5e0!3m2!1sne!2snp!4v1754279844640!5m2!1sne!2snp"
              className="absolute top-0 left-0 w-full h-full border-none"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zoom Beauty Academy Location"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      <div className="bg-secondary text-center py-4 text-sm font-medium tracking-wide">
        &copy; {new Date().getFullYear()} Zoom Beauty Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
