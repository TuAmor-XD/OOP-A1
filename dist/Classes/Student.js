"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
class Student {
    // Constructor
    constructor(id, fName, lName, dept) {
        this.studentID = id;
        this.firstName = fName;
        this.lastName = lName;
        this.department = dept;
        this.registeredEventID = -1;
    }
    /* ===== Setters ===== */
    setStudentID(id) {
        this.studentID = id;
    }
    setFirstName(fName) {
        this.firstName = fName;
    }
    setLastName(lName) {
        this.lastName = lName;
    }
    setDepartment(dept) {
        this.department = dept;
    }
    setRegisteredEventID(eventID) {
        this.registeredEventID = eventID;
    }
    /* ===== Getters ===== */
    getStudentID() {
        return this.studentID;
    }
    getFirstName() {
        return this.firstName;
    }
    getLastName() {
        return this.lastName;
    }
    getDepartment() {
        return this.department;
    }
    getRegisteredEventID() {
        return this.registeredEventID;
    }
    /* ===== Other Methods ===== */
    registerEvent(eventID) {
        this.registeredEventID = eventID;
    }
    displayStudent() {
        console.log("Student ID:", this.studentID);
        console.log("First Name:", this.firstName);
        console.log("Last Name:", this.lastName);
        console.log("Department:", this.department);
        if (this.registeredEventID !== -1) {
            console.log("Registered Event ID:", this.registeredEventID);
        }
        else {
            console.log("No event registered.");
        }
    }
}
exports.Student = Student;
