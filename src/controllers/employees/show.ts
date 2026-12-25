import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Employee } from 'orm/entities/employees/Employee';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const repository = getRepository(Employee);

    try {
        const employee = await repository.findOne(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found',
            });
        }

        res.customSuccess(
            200,
            'Employee found.',
            employee,
        );
    } catch (err) {
        const customError = new CustomError(
            400,
            'Raw',
            `Can't retrieve employee.`,
            null,
            err,
        );

        return next(customError);
    }
};