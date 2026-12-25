import { Request, Response, NextFunction } from 'express';

import { EmployeeService } from '../../services/EmployeeService';

import { EmployeeResponseDTO } from '../../dto/EmployeeResponseDTO';

export const create = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {

    try {

        const service = new EmployeeService();

        const employee = await service.create({
            fullName: req.body.fullName,
            rank: req.body.rank,
            position: req.body.position,
        });

        res.customSuccess(
            201,
            'Employee created.',
            new EmployeeResponseDTO(employee),
        );

    } catch (err) {
        return next(err);
    }
};