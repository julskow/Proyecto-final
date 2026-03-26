const { Router } = require('express');
const cartsController = require('../../controllers/carts.controller');

const router = Router();

router.post('/', cartsController.createCart);
router.get('/:cid', cartsController.getCartById);
router.post('/:cid/products/:pid', cartsController.addProductToCart);

router.delete('/:cid/products/:pid', cartsController.removeProductFromCart);
router.put('/:cid', cartsController.updateCartProducts);
router.put('/:cid/products/:pid', cartsController.updateProductQuantity);
router.delete('/:cid', cartsController.clearCart);

module.exports = router;
