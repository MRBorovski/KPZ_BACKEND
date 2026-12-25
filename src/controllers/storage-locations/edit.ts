import { Request, Response, NextFunction } from 'express';

import { StorageLocationService } from '../../services/StorageLocationService';

export const edit = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new StorageLocationService();
        const id = Number(req.params.id);
        const { name, employeeId } = req.body;

        if (
            (name !== undefined &&
                (typeof name !== 'string' || !name.trim())) ||
            (employeeId !== undefined &&
                (!Number.isInteger(employeeId) || employeeId <= 0))
        ) {
            return res.status(400).json({
                message: 'Invalid name or employeeId.',
            });
        }

        const location = await service.update(id, {
            name: name === undefined ? undefined : name.trim(),
            employeeId,
        });

        if (!location) {
            return res.status(404).json({
                message: 'Storage location or employee not found.',
            });
        }

        return res.status(200).json({
            message: 'Storage location updated.',
            data: location,
        });
    } catch (err) {
        return next(err);
    }
};
