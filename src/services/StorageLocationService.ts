import { getRepository } from 'typeorm';

import { StorageLocation } from '../orm/entities/storage-locations/StorageLocation';
import { Employee } from '../orm/entities/employees/Employee';

export class StorageLocationService {

    private repository = getRepository(StorageLocation);
    private employeeRepository = getRepository(Employee);

    async findAll() {
        return await this.repository.find({
            relations: ['employee'],
        });
    }

    async findOne(id: number) {
        return await this.repository.findOne(id, {
            relations: ['employee'],
        });
    }

    async create(data: {
        name: string;
        employeeId: number;
    }) {
        const employee = await this.employeeRepository.findOne(data.employeeId);

        if (!employee) {
            return null;
        }

        const location = this.repository.create({
            name: data.name,
            employee,
        });

        return await this.repository.save(location);
    }

    async update(
        id: number,
        data: {
            name?: string;
            employeeId?: number;
        }
    ) {
        const location = await this.repository.findOne(id);

        if (!location) {
            return null;
        }

        if (data.name !== undefined) {
            location.name = data.name;
        }

        if (data.employeeId !== undefined) {
            const employee = await this.employeeRepository.findOne(data.employeeId);

            if (!employee) {
                return null;
            }

            location.employee = employee;
        }

        return await this.repository.save(location);
    }

    async delete(id: number): Promise<boolean> {
        const location = await this.repository.findOne(id);

        if (!location) {
            return false;
        }

        const result = await this.repository.delete(id);

        return (result.affected ?? 0) > 0;
    }
}