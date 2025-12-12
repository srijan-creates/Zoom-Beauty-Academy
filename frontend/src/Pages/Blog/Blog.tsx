import { useState, useEffect } from "react";
import PageHero from "../../components/PageHero/PageHero";
import { CloudyImg } from "../../constants/images";
import api from "../../utils/axios";

import { Pagination } from '@mui/material';

interface BlogPost {
  _id: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
}

const ITEMS_PER_PAGE = 6;

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [page, setPage] = useState(1);

  const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get('/blog');
        if (response.data.success) {
          setBlogs(response.data.data);
        } else {
          setError("Failed to fetch blogs");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Page"
        backgroundImage={CloudyImg}
      />
      <section className="w-full font-display py-12">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <p className="text-center col-span-3">Loading posts...</p>
            ) : error ? (
              <p className="text-center col-span-3 text-red-500">{error}</p>
            ) : blogs
              .slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
              .map((data) => (
              <div
                key={data._id}
                className="bg-white shadow-md  rounded-xl overflow-hidden hover:shadow-lg transition group cursor-pointer"
              >
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-all duration-300"
                />
                <div className="p-5 flex flex-col gap-3">
                  <h3 className="text-xl font-semibold text-primary">{data.title}</h3>
                  <p className="text-sm text-black/70">{new Date(data.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm text-black/90 leading-relaxed line-clamp-3">
                    {data.description}
                  </p>
                  <button className="btn mt-3">
                    Read More 
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {blogs.length > ITEMS_PER_PAGE && (
            <div className="flex justify-center mt-12">
              <Pagination 
                count={Math.ceil(blogs.length / ITEMS_PER_PAGE)} 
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

export default Blog;
