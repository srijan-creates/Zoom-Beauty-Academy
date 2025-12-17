import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../utils/axios";
import Loading from "../../components/Loading/Loading";
import { 
  MdArrowBack, 
  MdCalendarToday, 
  MdPerson, 
  MdAccessTime, 
  MdShare,
  MdFacebook,
} from "react-icons/md";
import { FaTwitter, FaLinkedin } from "react-icons/fa";

interface BlogPost {
  _id: string;
  title: string;
  description: string;
  innerText: string;
  image: string;
  createdAt: string;
  userId: {
    name: string;
  };
}

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/blog/${id}`);
        if (response.data.success) {
          setBlog(response.data.data);
        } else {
          setError("Failed to fetch blog post");
        }

        const allPostsResponse = await api.get('/blog');
        if (allPostsResponse.data.success) {
          setRecentPosts(allPostsResponse.data.data.slice(0, 3));
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (loading) return <Loading open={true} />;

  if (error || !blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800">Post Not Found</h2>
        <p className="text-gray-500">{error || "The article you are looking for does not exist."}</p>
        <button onClick={() => navigate("/blog")} className="btn px-8 py-3">
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-white font-display">
      {/* Immersive Hero Section */}
      <div className="relative w-full h-[60vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-end pb-16 px-4">
          <div className="max-w-[1300px] mx-auto w-full">
            <button 
              onClick={() => navigate("/blog")} 
              className="mb-8 text-white/80 hover:text-white flex items-center gap-2 transition-colors group w-fit"
            >
              <div className="p-2 bg-white/10 rounded-full group-hover:bg-primary transition-colors">
                <MdArrowBack /> 
              </div>
              <span className="font-medium tracking-wide">Back to Blog</span>
            </button>

            <div className="space-y-4 animate-fadeIn">
              <div className="flex flex-wrap gap-4 text-sm font-medium text-white/90">
                <span className="bg-primary px-3 py-1 rounded-full text-white">
                  Technology
                </span>
                <span className="flex items-center gap-2">
                  <MdCalendarToday /> {new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span className="flex items-center gap-2">
                  <MdAccessTime /> 5 min read
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl drop-shadow-lg">
                {blog.title}
              </h1>

              <div className="flex items-center gap-4 pt-4">
                 <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-primary overflow-hidden flex items-center justify-center text-xl font-bold text-primary">
                    {blog.userId?.name.charAt(0)}
                 </div>
                 <div>
                    <p className="text-white font-medium text-lg">{blog.userId?.name || "Admin"}</p>
                    <p className="text-white/60 text-sm">Author</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1300px] mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Sidebar Left (Share) - Desktop */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center gap-6 sticky top-24 h-fit">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest rotate-180 mb-2 writing-mode-vertical">Share</p>
          <button className="p-3 text-gray-500 hover:text-[#1877F2] hover:bg-blue-50 rounded-full transition-all">
            <MdFacebook size={24} />
          </button>
          <button className="p-3 text-gray-500 hover:text-[#1DA1F2] hover:bg-blue-50 rounded-full transition-all">
            <FaTwitter size={24} />
          </button>
          <button className="p-3 text-gray-500 hover:text-[#0A66C2] hover:bg-blue-50 rounded-full transition-all">
            <FaLinkedin size={24} />
          </button>
          <button className="p-3 text-gray-500 hover:text-primary hover:bg-pink-50 rounded-full transition-all">
            <MdShare size={24} />
          </button>
        </div>

        {/* Article Content */}
        <div className="col-span-1 lg:col-span-8">
           <div className="prose prose-lg prose-headings:text-gray-900 prose-p:text-gray-600 prose-a:text-primary max-w-none">
              <p className="lead text-xl md:text-2xl text-gray-600 font-light mb-8 leading-relaxed border-l-4 border-primary pl-6 italic">
                {blog.description}
              </p>
              
              <div dangerouslySetInnerHTML={{ __html: blog.innerText.replace(/\n/g, '<br />') }} /> 
              {/* Note: Using dangerouslySetInnerHTML if we trust content, or just whitespace-pre-wrap if it's plain text. 
                  Given it's a "rich" blog, preserving line breaks is min requirement. 
                  The previous implementation used whitespace-pre-line which is safer but limits formatting. 
                  Let's stick to safe CSS styling for now but allow paragraphs. 
              */}
              <div className="whitespace-pre-line">
                 {(blog.innerText || "").replace(blog.description, "")} 
                 {/* Removing description if it was duplicated, otherwise just showing content */}
              </div>
           </div>

           {/* Mobile Share (Bottom) */}
           <div className="flex lg:hidden items-center gap-4 mt-12 pt-8 border-t border-gray-100">
              <span className="font-bold text-gray-900">Share this post:</span>
              <div className="flex gap-2">
                 <button className="p-2 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-colors"><MdFacebook/></button>
                 <button className="p-2 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-colors"><FaTwitter/></button>
                 <button className="p-2 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-colors"><FaLinkedin/></button>
              </div>
           </div>
        </div>

        {/* Sidebar Right (Recent Posts) */}
        <div className="col-span-1 lg:col-span-3 space-y-8">
           <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <span className="w-1 h-6 bg-primary rounded-full"/> Recent Posts
              </h3>
              <div className="space-y-6">
                {recentPosts.map(post => (
                  post._id !== blog._id && (
                    <div key={post._id} className="group cursor-pointer" onClick={() => navigate(`/blog/${post._id}`)}>
                       <div className="overflow-hidden rounded-lg mb-3 h-32">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                       </div>
                       <h4 className="font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                         {post.title}
                       </h4>
                       <span className="text-xs text-gray-500 mt-2 block">
                         {new Date(post.createdAt).toLocaleDateString()}
                       </span>
                    </div>
                  )
                ))}
              </div>
           </div>
        </div>

      </div>
    </article>
  );
};

export default BlogDetail;
