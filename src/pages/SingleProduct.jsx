import { useEffect, useState } from "react";
import { useAppContext } from "../context/appContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const SingleProduct = () => {
  const { products, navigate, addToCart } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  // Find the current product
  const product = products.find((product) => product._id === id);
  
  useEffect(() => {
    if (product && products.length > 0) {
      // Filter related products by the same category (excluding current product)
      const productsCopy = products.filter(
        (p) => p.category === product.category && p._id !== product._id
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]); // Added product as dependency

  useEffect(() => {
    if (product?.image?.[0]) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  // If product not found, show loading or error
  if (!product) {
    return (
      <div className="mt-16 flex justify-center items-center h-64">
        <p>Product not found or loading...</p>
      </div>
    );
  }

  // Handle description - check if it's string or array
  const descriptionArray = Array.isArray(product.description) 
    ? product.description 
    : typeof product.description === 'string' 
      ? product.description.split('\n').filter(line => line.trim() !== '')
      : [];

  return (
    <div className="mt-16 px-4">
      <p className="text-sm text-gray-600">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <Link to={"/products"} className="hover:text-indigo-500"> Products</Link> /
        <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-indigo-500">
          {" "}{product.category}
        </Link> /
        <span className="text-indigo-500"> {product.name}</span>
      </p>

      <div className="flex flex-col md:flex-row gap-8 mt-6">
        {/* Product Images */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {product.image.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className="border max-w-20 border-gray-300 rounded overflow-hidden cursor-pointer hover:border-indigo-400 transition"
              >
                <img
                  src={`http://localhost:5000/images/${image}`}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-16 object-cover"
                />
              </div>
            ))}
          </div>

          <div className="border border-gray-300 rounded overflow-hidden max-w-md">
            <img
              src={`http://localhost:5000/images/${thumbnail || product.image[0]}`}
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">{product.name}</h1>

          <div className="flex items-center gap-1 mt-2">
            {Array(5).fill("").map((_, i) => (
              <img
                key={i}
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt="star"
                className="w-5"
              />
            ))}
            <p className="text-base ml-2 text-gray-600">(4 reviews)</p>
          </div>

          <div className="mt-6">
            <p className="text-gray-500 line-through text-lg">
              Rs.{product.price}
            </p>
            <p className="text-2xl font-bold text-indigo-600">
              Rs.{product.offerPrice}
            </p>
            <span className="text-gray-500 text-sm">(inclusive of all taxes)</span>
          </div>

          {/* Stock Status */}
          <div className="mt-4">
            <span className={`px-3 py-1 rounded-full text-sm ${
              product.stockQuantity > 0 && product.inStock
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}>
              {product.stockQuantity > 0 && product.inStock 
                ? `In Stock (${product.stockQuantity} available)` 
                : "Out of Stock"}
            </span>
          </div>

          <p className="text-lg font-semibold mt-6">About Product</p>
          {descriptionArray.length > 0 ? (
            <ul className="list-disc ml-5 text-gray-700 mt-2 space-y-1">
              {descriptionArray.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600 mt-2">No description available.</p>
          )}

          <div className="flex items-center mt-8 gap-4">
            <button
              onClick={() => addToCart(product._id)}
              disabled={product.stockQuantity === 0 || !product.inStock}
              className={`flex-1 py-3 font-medium rounded transition ${
                product.stockQuantity === 0 || !product.inStock
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
              }}
              disabled={product.stockQuantity === 0 || !product.inStock}
              className={`flex-1 py-3 font-medium text-white rounded transition ${
                product.stockQuantity === 0 || !product.inStock
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-500 hover:bg-indigo-600"
              }`}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold">Related Products</h2>
            <div className="w-20 h-1 bg-indigo-500 rounded-full mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {relatedProducts
              .filter((p) => p.inStock)
              .map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => {
                navigate("/products");
              }}
              className="px-8 py-3 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
            >
              See More Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;