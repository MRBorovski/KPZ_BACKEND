import { Employee } from '../orm/entities/employees/Employee';

export class EmployeeResponseDTO {

    id: number;

    fullName: string;

    rank: string;

    position: string;

    constructor(employee: Employee) {

        this.id = employee.id;

        this.fullName = employee.fullName;

        this.rank = employee.rank;

        this.position = employee.position;
    }
}