const mongoose = require('mongoose');
const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const httpError = require('../utils/httpError');

function ensureObjectId(id, label) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, `${label} inválido`);
  }
}

function parseQuantity(quantity) {
  const parsed = Number.parseInt(quantity, 10);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw httpError(400, 'La cantidad debe ser un número entero mayor o igual a 1');
  }
  return parsed;
}

async function ensureProductsExist(productIds) {
  if (!productIds.length) return;

  const uniqueIds = [...new Set(productIds.map((id) => String(id)))];
  const found = await Product.countDocuments({ _id: { $in: uniqueIds } });

  if (found !== uniqueIds.length) {
    throw httpError(404, 'Uno o más productos no existen');
  }
}

function normalizeProductsArray(input) {
  if (!Array.isArray(input)) {
    throw httpError(400, 'Se requiere un arreglo de productos');
  }

  return input.map((item) => {
    const productId = item?.product || item?.pid || item?._id;
    ensureObjectId(productId, 'Producto');

    return {
      product: productId,
      quantity: parseQuantity(item?.quantity ?? 1),
    };
  });
}

async function createCart(products = []) {
  const normalized = normalizeProductsArray(products);
  await ensureProductsExist(normalized.map((p) => p.product));

  const created = await Cart.create({ products: normalized });
  return created.toObject();
}

async function getCartById(cid, { populate = false, lean = true } = {}) {
  ensureObjectId(cid, 'Carrito');

  let query = Cart.findById(cid);
  if (populate) query = query.populate('products.product');
  if (lean) query = query.lean();

  const cart = await query;
  if (!cart) throw httpError(404, 'Carrito no encontrado');

  return cart;
}

async function addProductToCart(cid, pid, quantity = 1) {
  ensureObjectId(cid, 'Carrito');
  ensureObjectId(pid, 'Producto');

  const parsedQuantity = parseQuantity(quantity);

  const [cart, productExists] = await Promise.all([
    Cart.findById(cid),
    Product.exists({ _id: pid }),
  ]);

  if (!cart) throw httpError(404, 'Carrito no encontrado');
  if (!productExists) throw httpError(404, 'Producto no encontrado');

  const existingItem = cart.products.find(
    (item) => String(item.product) === String(pid)
  );

  if (existingItem) {
    existingItem.quantity += parsedQuantity;
  } else {
    cart.products.push({ product: pid, quantity: parsedQuantity });
  }

  await cart.save();

  return getCartById(cid, { populate: true, lean: true });
}

async function removeProductFromCart(cid, pid) {
  ensureObjectId(cid, 'Carrito');
  ensureObjectId(pid, 'Producto');

  const cart = await Cart.findById(cid);
  if (!cart) throw httpError(404, 'Carrito no encontrado');

  const originalLength = cart.products.length;
  cart.products = cart.products.filter(
    (item) => String(item.product) !== String(pid)
  );

  if (cart.products.length === originalLength) {
    throw httpError(404, 'Producto no encontrado dentro del carrito');
  }

  await cart.save();

  return getCartById(cid, { populate: true, lean: true });
}

async function updateCartProducts(cid, productsInput) {
  ensureObjectId(cid, 'Carrito');

  const normalized = normalizeProductsArray(productsInput);
  await ensureProductsExist(normalized.map((p) => p.product));

  const updated = await Cart.findByIdAndUpdate(
    cid,
    { products: normalized },
    { new: true }
  );

  if (!updated) throw httpError(404, 'Carrito no encontrado');

  return getCartById(cid, { populate: true, lean: true });
}

async function updateProductQuantity(cid, pid, quantity) {
  ensureObjectId(cid, 'Carrito');
  ensureObjectId(pid, 'Producto');

  const parsedQuantity = parseQuantity(quantity);

  const cart = await Cart.findById(cid);
  if (!cart) throw httpError(404, 'Carrito no encontrado');

  const item = cart.products.find(
    (productInCart) => String(productInCart.product) === String(pid)
  );

  if (!item) {
    throw httpError(404, 'Producto no encontrado dentro del carrito');
  }

  item.quantity = parsedQuantity;
  await cart.save();

  return getCartById(cid, { populate: true, lean: true });
}

async function clearCart(cid) {
  ensureObjectId(cid, 'Carrito');

  const updated = await Cart.findByIdAndUpdate(
    cid,
    { products: [] },
    { new: true }
  );

  if (!updated) throw httpError(404, 'Carrito no encontrado');

  return getCartById(cid, { populate: true, lean: true });
}

module.exports = {
  createCart,
  getCartById,
  addProductToCart,
  removeProductFromCart,
  updateCartProducts,
  updateProductQuantity,
  clearCart,
};
