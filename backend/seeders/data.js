import bcrypt from 'bcrypt';

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    isAdmin: true,
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
  {
    name: 'Jane Doe',
    email: 'jane@example.com',
    password: 'password123',
  },
];

const categories = [
  { name: 'Electronics' },
  { name: 'Fashion' },
  { name: 'Home Appliances' },
  { name: 'Books' },
];

const products = [
  {
    name: 'Airpods Wireless Bluetooth Headphones',
    image: '/images/airpods.png',
    description: 'Bluetooth technology lets you connect it with compatible devices wirelessly.',
    brand: 'Apple',
    price: 89.99,
    countInStock: 20,
    rating: 4.5,
    numReviews: 12,
  },
  {
    name: 'iPhone 13 Pro 256GB Memory',
    image: '/images/iphone.png',
    description: 'Introducing the iPhone 13 Pro. A transformative triple-camera system.',
    brand: 'Apple',
    price: 999.99,
    countInStock: 15,
    rating: 4.8,
    numReviews: 8,
  },
  {
    name: 'Sony Playstation 5 Next-Gen Console',
    image: '/images/playstation.png',
    description: 'The ultimate home entertainment center starts with PlayStation 5.',
    brand: 'Sony',
    price: 499.99,
    countInStock: 10,
    rating: 5.0,
    numReviews: 45,
  },
  {
    name: 'Logitech G-Series Wireless Gaming Mouse',
    image: '/images/mouse.png',
    description: 'Get a better handle on your games with this Logitech LIGHTSYNC gaming mouse.',
    brand: 'Logitech',
    price: 49.99,
    countInStock: 30,
    rating: 4.1,
    numReviews: 24,
  },
  {
    name: 'Xbox Series X Console',
    image: '/images/xbox.png',
    description: 'Experience True 4K Gaming and fast loading speeds with the Xbox Series X.',
    brand: 'Microsoft',
    price: 499.99,
    countInStock: 8,
    rating: 4.9,
    numReviews: 32,
  },
  {
    name: 'Apple Watch Series 8',
    image: '/images/apple_watch.png',
    description: 'Your advanced health and fitness companion seamlessly synced with your iPhone.',
    brand: 'Apple',
    price: 399.99,
    countInStock: 25,
    rating: 4.7,
    numReviews: 140,
  },
  {
    name: 'Samsung 49-Inch Odyssey G9 Curved Monitor',
    image: '/images/monitor.png',
    description: 'Wrap yourself in immersive gaming with this massive curved ultrafast display.',
    brand: 'Samsung',
    price: 1399.99,
    countInStock: 5,
    rating: 4.6,
    numReviews: 11,
  },
  {
    name: 'Keychron Q1 Pro Custom Mechanical Keyboard',
    image: '/images/keyboard.png',
    description: 'A fully customizable 75% layout premium mechanical keyboard.',
    brand: 'Keychron',
    price: 199.99,
    countInStock: 12,
    rating: 4.9,
    numReviews: 88,
  },
];

export { users, categories, products };
