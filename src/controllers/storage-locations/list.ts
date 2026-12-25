import { Request, Response, NextFunction } from 'express';

import { StorageLocationService } from '../../services/StorageLocationService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new StorageLocationService();

        const locations = await service.findAll();

        res.customSuccess(
            200,
            'List of storage locations.',
            locations,
        );
    } catch (err) {
        const customError = new CustomError(
            400,
            'Raw',
            `Can't retrieve storage locations.`,
            null,
            err,
        );

        return next(customError);
    }
};