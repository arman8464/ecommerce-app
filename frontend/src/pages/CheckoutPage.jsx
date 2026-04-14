import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axiosInstance';
import { CheckCircle } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('123 Main St, New York, NY 10001');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Calculations
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
  const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/checkout');
    }
  }, [user, navigate]);

  const placeOrderHandler = async () => {
    try {
      const { data } = await api.post('/orders', {
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          productId: item.id
        })),
        shippingPrice,
        taxPrice,
        totalPrice,
        paymentMethod,
      });

      // Simulate payment step
      await api.put(`/orders/${data.id}/pay`);
      
      clearCart();
      setIsSuccess(true);
    } catch (err) {
      setError('Failed to process order.');
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60svh]">
        <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
        <p className="text-gray-600 mb-8 max-w-md text-center">
          Thank you for your purchase. We have received your order and will process it shortly.
        </p>
        <button 
          onClick={() => navigate('/')} 
          className="px-8 py-3 bg-primary text-white font-semibold rounded-lg transition-colors shadow-sm"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pt-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      {error && <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-6">{error}</div>}

      <div className="block lg:flex gap-8">
        <div className="lg:w-2/3 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 block border-b pb-2">Shipping Information</h2>
            <div className="text-gray-600 mt-4 leading-relaxed">
              <p className="font-semibold text-gray-800">{user?.name}</p>
              <textarea 
                className="w-full mt-2 p-3 border border-gray-200 rounded-lg outline-none focus:border-primary"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                rows="3"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 block border-b pb-2">Payment Method</h2>
            <select 
              className="w-full mt-4 p-3 border border-gray-200 rounded-lg outline-none focus:border-primary"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="Credit Card">Credit Card Simulation</option>
              <option value="PayPal">PayPal Simulation</option>
            </select>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 block border-b pb-2">Order Items</h2>
            <ul className="divide-y divide-gray-50 mt-4">
              {cartItems.map((item, index) => (
                <li key={index} className="flex justify-between py-3 items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-md flex items-center justify-center overflow-hidden border border-gray-200">
                      <img src={item.image} alt={item.name} className="object-contain w-full h-full p-1 mix-blend-multiply" />
                    </div>
                    <span className="font-medium text-gray-800">{item.name}</span>
                  </div>
                  <div className="text-gray-600 font-medium">
                    {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:w-1/3 mt-6 lg:mt-0">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg border border-gray-700 p-6 text-white sticky top-24">
            <h2 className="text-xl font-bold mb-6 border-b border-gray-600 pb-4">Payment Details</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-gray-300">
                <span>Subtotal</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-300">
                <span>Shipping</span>
                <span>${shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-300">
                <span>Tax</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-600">
              <span className="text-lg font-bold">Total</span>
              <span className="text-3xl font-bold text-primary-light">
                ${totalPrice}
              </span>
            </div>

            <button 
              onClick={placeOrderHandler}
              className="w-full mt-8 bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-primary/20"
            >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
