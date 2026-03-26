const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

module.exports = {
  PORT: Number(process.env.PORT) || 8080,
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/proyecto_final',
  DEFAULT_CART_ID: process.env.DEFAULT_CART_ID || null,
};
