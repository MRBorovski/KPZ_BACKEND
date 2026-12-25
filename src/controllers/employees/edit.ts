import { Request, Response, NextFunction } from 'express';

import { EmployeeService } from '../../services/EmployeeService';
import { EmployeeResponseDTO } from '../../dto/EmployeeResponseDTO';

export const edit = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const service = new EmployeeService();

        const id = Number(req.params.id);

        const { fullName, rank, position } = req.body;

        const employee = await service.update(id, {
            fullName,
            rank,
            position,
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found.',
            });
        }

        return res.status(200).json({
            message: 'Employee updated.',
            data: new EmployeeResponseDTO(employee),
        });
    } catch (err) {
        return next(err);
    }
};