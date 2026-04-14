import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import { sequelize, User, Product, Category, Order, OrderItem, Review, Cart } from '../models/index.js';
import { users, categories, products } from './data.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    // Sync DB and drop existing tables
    await sequelize.sync({ force: true });
    console.log('Database synced & cleared.');

    // Insert Users
    const createdUsers = await User.bulkCreate(users, { individualHooks: true }); // Uses bcrypt hook
    const adminUserId = createdUsers[0].id; // The first user is the admin

    // Insert Categories
    const createdCategories = await Category.bulkCreate(categories);
    const electronicsId = createdCategories[0].id;

    // Attach dependencies to products
    const sampleProducts = products.map((product) => {
      return { ...product, categoryId: electronicsId };
    });

    // Insert Products
    await Product.bulkCreate(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await sequelize.sync({ force: true }); // Fast way to drop content 

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
