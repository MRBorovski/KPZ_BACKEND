import { getRepository } from 'typeorm';

import { Employee } from '../orm/entities/employees/Employee';

export class EmployeeService {

    private repository = getRepository(Employee);

    async findAll() {
        return await this.repository.find();
    }

    async findOne(id: number) {
        return await this.repository.findOne(id);
    }

    async create(data: {
        fullName: string;
        rank: string;
        position: string;
    }) {
        const employee = this.repository.create(data);

        await this.repository.save(employee);

        return employee;
    }

    async update(
        id: number,
        data: {
            fullName?: string;
            rank?: string;
            position?: string;
        }
    ) {
        const employee = await this.repository.findOne(id);

        if (!employee) {
            return null;
        }

        this.repository.merge(employee, data);

        return await this.repository.save(employee);
    }
    async delete(id: number): Promise<boolean> {
    const employee = await this.repository.findOne(id);

    if (!employee) {
        return false;
    }

    const result = await this.repository.delete(id);

    return (result.affected ?? 0) > 0;
}
}