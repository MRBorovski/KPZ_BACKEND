import { Request, Response, NextFunction } from 'express';

import { StorageLocationService } from '../../services/StorageLocationService';

export const create = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new StorageLocationService();

        const { name, employeeId } = req.body;

        if (
            typeof name !== 'string' ||
            !name.trim() ||
            !Number.isInteger(employeeId) ||
            employeeId <= 0
        ) {
            return res.status(400).json({
                message: 'Valid name and employeeId are required.',
            });
        }

        const location = await service.create({
            name: name.trim(),
            employeeId,
        });

        if (!location) {
            return res.status(404).json({
                message: 'Employee not found.',
            });
        }

        return res.status(201).json({
            message: 'Storage location created.',
            data: location,
        });
    } catch (err) {
        return next(err);
    }
};