import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart } from 'lucide-react';
import api from '../api/axiosInstance';
import { CartContext } from '../context/CartContext';

const ProductPage = () => {
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="flex justify-center mt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center font-bold">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto pt-4">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back to Catalog
      </Link>

      <div className="block lg:flex gap-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        {/* Product Image */}
        <div className="lg:w-1/2 flex justify-center items-center bg-gray-50 rounded-2xl p-6 lg:p-12 min-h-[400px]">
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-contain w-full h-full mix-blend-multiply" 
          />
        </div>

        {/* Product Details */}
        <div className="lg:w-1/2 flex flex-col justify-center mt-8 lg:mt-0">
          <span className="text-sm text-primary font-bold tracking-widest uppercase mb-2">
            {product.brand}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center text-yellow-400">
              <Star className="w-5 h-5 fill-current" />
              <span className="ml-1 text-gray-700 font-medium">{product.rating}</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">{product.numReviews} Reviews</span>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.description}</p>

          <div className="text-4xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-8">
            ${product.price}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="font-medium text-gray-700">Status:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.countInStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-6 mb-8">
              <span className="font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                >-</button>
                <span className="px-4 py-2 font-medium border-x border-gray-300 min-w-[50px] text-center">{qty}</span>
                <button 
                  onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                >+</button>
              </div>
            </div>
          )}

          <button 
            onClick={addToCartHandler}
            disabled={product.countInStock === 0}
            className="w-full flex justify-center items-center gap-2 bg-gray-900 hover:bg-black text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
