import { Router } from 'express';
import { createProduct, getAllProducts, getLowStockProducts } from '../controllers/inventoryController';

const router = Router();

router.post('/', createProduct);
router.get('/', getAllProducts);
router.get('/low-stock', getLowStockProducts);

export default router;
