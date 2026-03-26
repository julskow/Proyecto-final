const mongoose = require('mongoose');
const { DEFAULT_CART_ID } = require('../config/env');
const productService = require('../services/product.service');
const cartService = require('../services/cart.service');

let runtimeCartId = DEFAULT_CART_ID;

async function resolveCartId(candidateCartId) {
  const candidates = [candidateCartId, runtimeCartId].filter(Boolean);

  for (const candidate of candidates) {
    if (!mongoose.Types.ObjectId.isValid(candidate)) continue;
    try {
      await cartService.getCartById(candidate);
      runtimeCartId = candidate;
      return candidate;
    } catch {
      // intenta con siguiente candidato
    }
  }

  const created = await cartService.createCart([]);
  runtimeCartId = String(created._id);
  return runtimeCartId;
}

function buildViewPageLink({ req, page, cartId }) {
  const params = new URLSearchParams();
  params.set('page', String(page));

  if (req.query.limit) params.set('limit', req.query.limit);
  if (req.query.sort) params.set('sort', req.query.sort);
  if (req.query.query) params.set('query', req.query.query);
  if (cartId) params.set('cid', cartId);

  return `/products?${params.toString()}`;
}

async function renderProducts(req, res) {
  try {
    const cartId = await resolveCartId(req.query.cid);

    const paginationData = await productService.getProductsPaginated({
      limit: req.query.limit,
      page: req.query.page,
      sort: req.query.sort,
      query: req.query.query,
      baseUrl: `${req.protocol}://${req.get('host')}/products`,
    });

    const pagination = {
      ...paginationData,
      prevLink: paginationData.hasPrevPage
        ? buildViewPageLink({ req, page: paginationData.prevPage, cartId })
        : null,
      nextLink: paginationData.hasNextPage
        ? buildViewPageLink({ req, page: paginationData.nextPage, cartId })
        : null,
    };

    return res.render('products/index', {
      title: 'Listado de productos',
      products: paginationData.payload,
      pagination,
      cartId,
      query: req.query.query || '',
      sort: req.query.sort || '',
      limit: Number.parseInt(req.query.limit, 10) || 10,
      hasProducts: paginationData.payload.length > 0,
    });
  } catch (error) {
    return res.status(error.status || 500).render('error', {
      title: 'Error',
      message: error.message || 'Error al cargar productos',
    });
  }
}

async function renderProductDetail(req, res) {
  try {
    const [product, cartId] = await Promise.all([
      productService.getProductById(req.params.pid),
      resolveCartId(req.query.cid),
    ]);

    return res.render('products/detail', {
      title: product.title,
      product,
      cartId,
    });
  } catch (error) {
    return res.status(error.status || 500).render('error', {
      title: 'Error',
      message: error.message || 'No se pudo cargar el producto',
    });
  }
}

async function renderCart(req, res) {
  try {
    const cart = await cartService.getCartById(req.params.cid, {
      populate: true,
      lean: true,
    });

    const items = cart.products
      .filter((item) => item.product)
      .map((item) => ({
        product: item.product,
        quantity: item.quantity,
        subtotal: Number(item.product.price) * Number(item.quantity),
      }));

    const total = items.reduce((acc, item) => acc + item.subtotal, 0);

    return res.render('carts/detail', {
      title: `Carrito ${cart._id}`,
      cartId: cart._id,
      items,
      hasItems: items.length > 0,
      total,
    });
  } catch (error) {
    return res.status(error.status || 500).render('error', {
      title: 'Error',
      message: error.message || 'No se pudo cargar el carrito',
    });
  }
}

module.exports = {
  renderProducts,
  renderProductDetail,
  renderCart,
};
