import { Router } from 'express';
import userRoutes from '../resources/users/routes'; 

const router = Router();

router.use('/users', userRoutes);

export default router;