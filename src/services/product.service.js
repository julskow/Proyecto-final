const Product = require('../models/product.model');
const httpError = require('../utils/httpError');

function parsePositiveInt(value, defaultValue) {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : defaultValue;
}

function parseSort(sort) {
  if (sort === 'asc') return { price: 1 };
  if (sort === 'desc') return { price: -1 };
  return undefined;
}

function parseBoolean(value) {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return null;

  const normalized = value.trim().toLowerCase();
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  return null;
}

function parseQueryFilter(rawQuery) {
  if (!rawQuery || typeof rawQuery !== 'string') return {};

  const query = rawQuery.trim();
  if (!query) return {};

  if (query.toLowerCase() === 'available') return { status: true };
  if (query.toLowerCase() === 'unavailable') return { status: false };

  const booleanValue = parseBoolean(query);
  if (booleanValue !== null) return { status: booleanValue };

  if (query.startsWith('{') && query.endsWith('}')) {
    try {
      const parsed = JSON.parse(query);
      const filter = {};
      if (typeof parsed.category === 'string' && parsed.category.trim()) {
        filter.category = parsed.category.trim();
      }
      const parsedStatus = parseBoolean(parsed.status);
      if (parsedStatus !== null) {
        filter.status = parsedStatus;
      }
      return filter;
    } catch {
      return { category: query };
    }
  }

  if (query.includes(':')) {
    const [rawKey, ...rest] = query.split(':');
    const key = rawKey.trim().toLowerCase();
    const value = rest.join(':').trim();

    if (key === 'category' && value) return { category: value };

    if ((key === 'status' || key === 'availability') && value) {
      const parsedStatus = parseBoolean(value);
      if (parsedStatus !== null) return { status: parsedStatus };
    }
  }

  return { category: query };
}

function buildPageLink(baseUrl, params, targetPage) {
  if (!baseUrl) return null;

  const searchParams = new URLSearchParams();
  searchParams.set('page', String(targetPage));

  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.sort) searchParams.set('sort', params.sort);
  if (params.query) searchParams.set('query', params.query);

  return `${baseUrl}?${searchParams.toString()}`;
}

async function getProductsPaginated({ limit, page, sort, query, baseUrl }) {
  const parsedLimit = parsePositiveInt(limit, 10);
  const parsedPage = parsePositiveInt(page, 1);
  const parsedSort = parseSort(sort);
  const filter = parseQueryFilter(query);

  const result = await Product.paginate(filter, {
    limit: parsedLimit,
    page: parsedPage,
    sort: parsedSort,
    lean: true,
  });

  const paramsForLinks = {
    limit: parsedLimit,
    sort: sort === 'asc' || sort === 'desc' ? sort : null,
    query: typeof query === 'string' && query.trim() ? query.trim() : null,
  };

  return {
    status: 'success',
    payload: result.docs,
    totalPages: result.totalPages,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
    page: result.page,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage
      ? buildPageLink(baseUrl, paramsForLinks, result.prevPage)
      : null,
    nextLink: result.hasNextPage
      ? buildPageLink(baseUrl, paramsForLinks, result.nextPage)
      : null,
  };
}

async function getProductById(pid) {
  const product = await Product.findById(pid).lean();
  if (!product) throw httpError(404, 'Producto no encontrado');
  return product;
}

async function createProduct(data) {
  const created = await Product.create(data);
  return created.toObject();
}

async function updateProduct(pid, data) {
  const updated = await Product.findByIdAndUpdate(pid, data, {
    new: true,
    runValidators: true,
    lean: true,
  });

  if (!updated) throw httpError(404, 'Producto no encontrado');
  return updated;
}

async function deleteProduct(pid) {
  const deleted = await Product.findByIdAndDelete(pid).lean();
  if (!deleted) throw httpError(404, 'Producto no encontrado');
  return deleted;
}

module.exports = {
  getProductsPaginated,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
