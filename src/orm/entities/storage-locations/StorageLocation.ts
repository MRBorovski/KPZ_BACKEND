import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne
} from 'typeorm';

import { Employee } from '../employees/Employee';

@Entity('storage_locations')
export class StorageLocation {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToOne(
        () => Employee,
        employee => employee.storageLocations
    )
    employee: Employee;
}