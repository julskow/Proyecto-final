const productService = require('../services/product.service');
const errorResponse = require('../utils/errorResponse');

async function getProducts(req, res) {
  try {
    const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;

    const result = await productService.getProductsPaginated({
      limit: req.query.limit,
      page: req.query.page,
      sort: req.query.sort,
      query: req.query.query,
      baseUrl,
    });

    return res.json(result);
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function getProductById(req, res) {
  try {
    const product = await productService.getProductById(req.params.pid);
    return res.json({ status: 'success', payload: product });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function createProduct(req, res) {
  try {
    const created = await productService.createProduct(req.body);
    return res.status(201).json({ status: 'success', payload: created });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function updateProduct(req, res) {
  try {
    const updated = await productService.updateProduct(req.params.pid, req.body);
    return res.json({ status: 'success', payload: updated });
  } catch (error) {
    return errorResponse(res, error);
  }
}

async function deleteProduct(req, res) {
  try {
    const deleted = await productService.deleteProduct(req.params.pid);
    return res.json({ status: 'success', payload: deleted });
  } catch (error) {
    return errorResponse(res, error);
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
