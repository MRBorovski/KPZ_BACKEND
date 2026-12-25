import { Request, Response, NextFunction } from 'express';

import { EmployeeService } from '../../services/EmployeeService';
import { EmployeeResponseDTO } from '../../dto/EmployeeResponseDTO';

import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {

    const service = new EmployeeService();

    try {

        const employees = await service.findAll();

        const response = employees.map(
            employee => new EmployeeResponseDTO(employee),
        );

        res.customSuccess(
            200,
            'List of employees.',
            response,
        );

    } catch (err) {

        const customError = new CustomError(
            400,
            'Raw',
            `Can't retrieve employees.`,
            null,
            err,
        );

        return next(customError);
    }
};