import { Request, Response, NextFunction } from 'express';

import { EmployeeService } from '../../services/EmployeeService';

export const destroy = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new EmployeeService();

        const id = Number(req.params.id);

        const deleted = await service.delete(id);

        if (!deleted) {
            return res.status(404).json({
                message: 'Employee not found.',
            });
        }

        return res.status(200).json({
            message: 'Employee deleted successfully.',
        });
    } catch (err) {
        return next(err);
    }
};