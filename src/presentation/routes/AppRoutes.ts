import { Router } from 'express';

import {
  authRoutes,
  cartRoutes,
  categoryRoutes,
  orderRoutes,
  productRoutes,
  userRoutes,
} from '../../composition/root';

const router = Router();

router.use('/auth', authRoutes);

router.use('/user', userRoutes);

router.use('/categories', categoryRoutes);

router.use('/products', productRoutes);

router.use('/orders', orderRoutes);

router.use('/cart', cartRoutes);

export default router;
