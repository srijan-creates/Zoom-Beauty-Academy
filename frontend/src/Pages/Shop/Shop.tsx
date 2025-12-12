import { useEffect, useState } from "react";
import { FaCartShopping } from "react-icons/fa6";
import PageHero from "../../components/PageHero/PageHero";
import { CloudyImg } from "../../constants/images";

type Product = {
  id: number;
  name: string;
  image_link: string;
  description: string;
  price: string; 
};

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(
      "https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"
    )
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 24)));
  }, []);

  return (
    <>
      <PageHero
        title="Our"
        subtitle="Products"
        backgroundImage={CloudyImg}
      />
      <section className="w-full font-display py-16 bg-gray-50">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden p-6 flex flex-col min-h-[500px] transition-transform duration-300 hover:scale-[1.03]"
              >
                <div className="flex-shrink-0">
                  <img
                    src={product.image_link}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-md"
                  />
                </div>
                <div className="mt-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-primary leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm text-black/70 line-clamp-3 mt-3 flex-grow leading-relaxed">
                    {product.description}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-gray-900">
                    ${product.price || "N/A"}
                  </p>
                  <button
                    className="btn mt-6 flex items-center justify-center gap-3"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <FaCartShopping size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Shop;
