import { Request, Response, NextFunction } from 'express';

import { StorageLocationService } from '../../services/StorageLocationService';

export const destroy = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new StorageLocationService();
        const id = Number(req.params.id);

        const deleted = await service.delete(id);

        if (!deleted) {
            return res.status(404).json({
                message: 'Storage location not found.',
            });
        }

        return res.status(200).json({
            message: 'Storage location deleted successfully.',
        });
    } catch (err) {
        return next(err);
    }
};