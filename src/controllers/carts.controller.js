const cartService = require('../services/cart.service');
const errorResponse = require('../utils/errorResponse');

async function createCart(req, res) {
  try {
    const productsInput = Array.isArray(req.body)
      ? req.body
      : req.body?.products || [];
    const created = await cartService.createCart(productsInput);
    return res.status(201).json({ status: 'success', payload: created });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function getCartById(req, res) {
  try {
    const cart = await cartService.getCartById(req.params.cid, {
      populate: true,
      lean: true,
    });

    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function addProductToCart(req, res) {
  try {
    const quantity = req.body?.quantity ?? 1;
    const cart = await cartService.addProductToCart(
      req.params.cid,
      req.params.pid,
      quantity
    );

    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function removeProductFromCart(req, res) {
  try {
    const cart = await cartService.removeProductFromCart(req.params.cid, req.params.pid);
    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function updateCartProducts(req, res) {
  try {
    const productsInput = Array.isArray(req.body) ? req.body : req.body?.products;
    const cart = await cartService.updateCartProducts(req.params.cid, productsInput);
    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function updateProductQuantity(req, res) {
  try {
    const { quantity } = req.body;
    const cart = await cartService.updateProductQuantity(
      req.params.cid,
      req.params.pid,
      quantity
    );

    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function clearCart(req, res) {
  try {
    const cart = await cartService.clearCart(req.params.cid);
    return res.json({ status: 'success', payload: cart });
  } catch (error) {
    return errorResponse(res, error);
  }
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
