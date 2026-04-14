import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col group">
      <Link to={`/product/${product.id}`} className="relative h-64 overflow-hidden block bg-gray-50 flex items-center justify-center p-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-contain w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
        />
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
          <span className="text-sm text-gray-400">({product.numReviews})</span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg text-gray-800 line-clamp-2 hover:text-primary transition-colors mb-4">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex justify-between items-end border-t border-gray-50 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">{product.brand}</span>
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
