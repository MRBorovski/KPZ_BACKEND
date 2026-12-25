import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from 'typeorm';

import { StorageLocation } from '../storage-locations/StorageLocation';

@Entity('employees')
export class Employee {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fullName: string;

    @Column()
    rank: string;

    @Column()
    position: string;

    @OneToMany(
        () => StorageLocation,
        storage => storage.employee
    )
    storageLocations: StorageLocation[];
}