export interface IStudent {
    // Getters
    getStudentID(): number;
    getFirstName(): string;
    getLastName(): string;
    getDepartment(): string;
    getRegisteredEventID(): number;

    // Setters
    setStudentID(id: number): void;
    setFirstName(fName: string): void;
    setLastName(lName: string): void;
    setDepartment(dept: string): void;
    setRegisteredEventID(eventID: number): void;

    // Other methods
    registerEvent(eventID: number): void;
    displayStudent(): void;
}