import { useState, useEffect } from "react";
import { BiChevronRight } from "react-icons/bi";
import { CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import { Link } from "react-router-dom";
import api from "../../utils/axios";

import { Pagination } from '@mui/material';

interface Service {
  _id: string;
  name: string;
  price: number;
  desc: string;
  imageURL: string;
}

const ITEMS_PER_PAGE = 6;

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [page, setPage] = useState(1);

  const handleChangePage = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services');
        if (response.data.success) {
          setServices(response.data.data);
        } else {
          setError("Failed to fetch services");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <>
      <PageHero title="Service" subtitle="Catalog" backgroundImage={CloudyImg} />

      <section className="w-full py-12 font-display">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-secondary text-xl lg:text-5xl font-semibold">
              Explore Our
            </h2>
            <h2 className="text-primary text-3xl lg:text-5xl font-bold">
              Premium Beauty Services
            </h2>
            <p className="text-base lg:text-lg text-black/80 leading-relaxed">
              Discover a wide range of premium beauty services designed to enhance your natural glow, boost confidence, and provide a luxurious self-care experience. Perfect for every style, every occasion, and every you. Below Mentioned Price is Base Rate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loading ? (
              <p className="text-center col-span-2">Loading services...</p>
            ) : error ? (
              <p className="text-center col-span-2 text-red-500">{error}</p>
            ) : services
              .slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
              .map((data) => (
              <div
                key={data._id}
                className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >
                <div className="bg-gray-50 p-4 rounded-t-lg">
                  <div className="aspect-[4/3] overflow-hidden rounded-md">
                    <img
                      src={data.imageURL}
                      alt={data.name}
                      className="w-full h-full object-cover object-center rounded-md"
                    />
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div className="text-white bg-secondary max-w-fit px-3 py-1 font-bold text-lg rounded">
                    Rs. {data.price}
                  </div>
                  <h3 className="text-xl font-semibold">{data.name}</h3>
                  <p className="text-sm text-black/80">{data.desc}</p>

                  <Link to="/booking-form" className="flex items-center gap-2 mt-4 btn">
                    Book Now
                    <BiChevronRight className="text-xl" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {services.length > ITEMS_PER_PAGE && (
            <div className="flex justify-center mt-12">
              <Pagination 
                count={Math.ceil(services.length / ITEMS_PER_PAGE)} 
                page={page} 
                onChange={handleChangePage} 
                color="primary" 
              />
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default Services;
