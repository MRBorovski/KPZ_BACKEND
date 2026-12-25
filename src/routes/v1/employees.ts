import { Router } from 'express';

import {
    list,
    show,
    create,
    edit,
    destroy,
} from 'controllers/employees';

import { validatorCreateEmployee } from 'middleware/validation/employee/validatorCreateEmployee';

const router = Router();

router.get('/', list);

router.get('/:id([0-9]+)', show);

router.patch('/:id([0-9]+)', edit);

router.delete('/:id([0-9]+)', destroy);

router.post(
    '/',
    validatorCreateEmployee,
    create,
);

export default router;