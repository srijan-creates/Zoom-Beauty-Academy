import { useEffect, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

type Product = {
  id: number;
  name: string;
  image_link: string;
  description: string;
  price: string;
};

const Cart = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch("https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline")
      .then((res) => res.json())
      .then((data) => setProduct(data[0] || null));
  }, []);

  const increaseQuantity = () => setQuantity((q) => q + 1);
  const decreaseQuantity = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  if (!product) {
    return (
      <div className="text-center py-20 text-black/70 text-xl">
        Loading cart item...
      </div>
    );
  }

  return (
    <section className="w-full font-display py-12">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full max-w-[600px] aspect-[1/1] overflow-hidden">
            <div className="rounded-xl overflow-hidden shadow mb-6 border bg-white">
              <img
                src={product.image_link}
                alt={product.name}
                className="w-full h-[400px] object-contain"
              />
            </div>
          </div>
          <div className="w-full flex-1 flex flex-col gap-6">
            <h2 className="text-secondary font-semibold text-xl lg:text-2xl text-center md:text-left">
              Selected Product
            </h2>

            <span className="text-3xl lg:text-5xl font-semibold leading-snug text-center md:text-left">
              <span className="text-secondary">Maybelline </span>
              <span className="text-primary">{product.name}</span>
            </span>

            <p className="text-sm lg:text-base leading-relaxed text-black/90 text-justify">
              {product.description || "No description available."}
            </p>

            <p className="text-2xl font-semibold text-green-700">
              ${product.price}
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={decreaseQuantity}
                className="p-2 border rounded hover:bg-gray-100 transition"
              >
                <FaMinus />
              </button>
              <span className="text-lg font-medium">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="p-2 border rounded hover:bg-gray-100 transition"
              >
                <FaPlus />
              </button>
            </div>
            <button className="btn">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
