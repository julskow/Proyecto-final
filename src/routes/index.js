const { Router } = require('express');
const productsRouter = require('./api/products.router');
const cartsRouter = require('./api/carts.router');
const viewsRouter = require('./views.router');

const router = Router();

router.use('/api/products', productsRouter);
router.use('/api/carts', cartsRouter);
router.use('/', viewsRouter);

module.exports = router;
