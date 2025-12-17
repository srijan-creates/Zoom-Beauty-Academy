import { useState, useEffect } from "react";
import PageHero from "../../components/PageHero/PageHero";
import * as img from "../../constants/images";
import api from "../../utils/axios";

import { Pagination } from '@mui/material';

interface GalleryItem {
  _id: string;
  imageUrl: string;
  imageAlt: string;
}

const ITEMS_PER_PAGE = 9;

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState<GalleryItem[]>([]);
  const [page, setPage] = useState(1);

  const handleChangePage = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await api.get('/gallery');
        if (response.data.success) {
          setGalleryImages(response.data.data);
        } else {
          setError("Failed to fetch gallery");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching gallery");
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle=""
        backgroundImage={img.CloudyImg}
      />

      <section className="w-full font-display py-16 bg-gray-50">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-3">Moments That Define Us</h2>
            <p className="text-black/70 max-w-2xl mx-auto text-base">
              Take a look at the vibrant life of Zoom Beauty Academy — from training sessions to award ceremonies and everything in between.
            </p>
          </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {loading ? (
                <p className="text-center col-span-3">Loading gallery...</p>
              ) : error ? (
                <p className="text-center col-span-3 text-red-500">{error}</p>
              ) : galleryImages
                .slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
                .map((item) => (
                <div
                  key={item._id}
                  className="rounded-xl overflow-hidden shadow hover:shadow-lg transition group aspect-[4/3] bg-white"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt || "Gallery Image"}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 group-hover:brightness-110 cursor-pointer"
                  />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {galleryImages.length > ITEMS_PER_PAGE && (
              <div className="flex justify-center mt-12">
                <Pagination 
                  count={Math.ceil(galleryImages.length / ITEMS_PER_PAGE)} 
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

export default Gallery;
