import { Router } from 'express';

import auth from './auth';
import users from './users';
import storageLocations from './storage-locations';
import employees from './employees';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);
router.use('/storage-locations', storageLocations);
router.use('/employees', employees);

export default router;