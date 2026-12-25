import { Request, Response, NextFunction } from 'express';

export async function validatorCreateEmployee(
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> {
    const { fullName, rank, position } = req.body || {};

    if (typeof fullName !== 'string' || !fullName.trim()) {
        res.status(400).json({
            message: 'Full name is required',
        });
        return;
    }

    if (typeof rank !== 'string' || !rank.trim()) {
        res.status(400).json({
            message: 'Rank is required',
        });
        return;
    }

    if (typeof position !== 'string' || !position.trim()) {
        res.status(400).json({
            message: 'Position is required',
        });
        return;
    }

    next();
}