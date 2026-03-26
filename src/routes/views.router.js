const { Router } = require('express');
const viewsController = require('../controllers/views.controller');

const router = Router();

router.get('/', (req, res) => {
  res.redirect('/products');
});

router.get('/products', viewsController.renderProducts);
router.get('/products/:pid', viewsController.renderProductDetail);
router.get('/carts/:cid', viewsController.renderCart);

module.exports = router;
