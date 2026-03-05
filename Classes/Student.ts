import { IStudent } from "./Student.interface";

export class Student implements IStudent {
    private studentID: number;
    private firstName: string;
    private lastName: string;
    private department: string;
    private registeredEventID: number;

    // Constructor
    constructor(id: number, fName: string, lName: string, dept: string) {
        this.studentID = id;
        this.firstName = fName;
        this.lastName = lName;
        this.department = dept;
        this.registeredEventID = -1;
    }

    /* ===== Setters ===== */

    public setStudentID(id: number): void {
        this.studentID = id;
    }

    public setFirstName(fName: string): void {
        this.firstName = fName;
    }

    public setLastName(lName: string): void {
        this.lastName = lName;
    }

    public setDepartment(dept: string): void {
        this.department = dept;
    }

    public setRegisteredEventID(eventID: number): void {
        this.registeredEventID = eventID;
    }

    /* ===== Getters ===== */

    public getStudentID(): number {
        return this.studentID;
    }

    public getFirstName(): string {
        return this.firstName;
    }

    public getLastName(): string {
        return this.lastName;
    }

    public getDepartment(): string {
        return this.department;
    }

    public getRegisteredEventID(): number {
        return this.registeredEventID;
    }

    /* ===== Other Methods ===== */

    public registerEvent(eventID: number): void {
        this.registeredEventID = eventID;
    }

    public displayStudent(): void {
        console.log("Student ID:", this.studentID);
        console.log("First Name:", this.firstName);
        console.log("Last Name:", this.lastName);
        console.log("Department:", this.department);

        if (this.registeredEventID !== -1) {
            console.log("Registered Event ID:", this.registeredEventID);
        } else {
            console.log("No event registered.");
        }
    }
}