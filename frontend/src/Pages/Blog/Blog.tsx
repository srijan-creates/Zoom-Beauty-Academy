import { useState, useEffect } from "react";
import { Pagination } from '@mui/material';
import { useNavigate } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import { CloudyImg } from "../../constants/images";
import api from "../../utils/axios";
import Loading from "../../components/Loading/Loading";

interface BlogPost {
  _id: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
}

const ITEMS_PER_PAGE = 6;

const Blog = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleChangePage = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
        title="Our Blog"
        subtitle="Latest News & Updates"
        backgroundImage={CloudyImg}
      />
      <section className="w-full font-display py-16 bg-gray-50">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-3 min-h-[300px]"><Loading open={true} /></div>
            ) : error ? (
              <p className="text-center col-span-3 text-red-500 text-xl">{error}</p>
            ) : blogs.length === 0 ? (
                 <p className="text-center col-span-3 text-gray-500 text-xl">No blog posts found.</p>
            ) : ( 
               blogs
                .slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
                .map((data) => (
                <div
                  key={data._id}
                  onClick={() => navigate(`/blog/${data._id}`)}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col h-full border border-gray-100"
                >
                  <div className="relative overflow-hidden h-56">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                    <img
                      src={data.image}
                      alt={data.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary z-20 shadow-sm">
                        {new Date(data.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-3 line-clamp-2">
                        {data.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed line-clamp-3 mb-6 flex-grow text-sm">
                      {data.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                        <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                            Read Article <span className="text-lg">→</span>
                        </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {blogs.length > ITEMS_PER_PAGE && (
            <div className="flex justify-center mt-12">
              <Pagination 
                count={Math.ceil(blogs.length / ITEMS_PER_PAGE)} 
                page={page} 
                onChange={handleChangePage} 
                color="primary" 
                size="large"
              />
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default Blog;
