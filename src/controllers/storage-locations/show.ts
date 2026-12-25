import { Request, Response, NextFunction } from 'express';

import { StorageLocationService } from '../../services/StorageLocationService';

export const show = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new StorageLocationService();

        const id = Number(req.params.id);

        const location = await service.findOne(id);

        if (!location) {
            return res.status(404).json({
                message: 'Storage location not found.',
            });
        }

        return res.status(200).json({
            message: 'Storage location found.',
            data: location,
        });
    } catch (err) {
        return next(err);
    }
};
