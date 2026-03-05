import { IEvent } from "./Event.interface";

export class Event implements IEvent {
    private eventID: number;
    private eventName: string;
    private eventDate: string;
    private maxParticipants: number;
    private numberOfParticipants: number;

    // Constructor
    constructor(id: number, name: string, date: string, maxPart: number) {
        this.eventID = id;
        this.eventName = name;
        this.eventDate = date;
        this.maxParticipants = maxPart;
        this.numberOfParticipants = 0; // initially set to 0
    }

    /* ===== Setters ===== */

    public setEventID(id: number): void {
        this.eventID = id;
    }

    public setEventName(name: string): void {
        this.eventName = name;
    }

    public setEventDate(date: string): void {
        this.eventDate = date;
    }

    public setMaxParticipants(maxPart: number): void {
        this.maxParticipants = maxPart;
    }

    public setNumberOfParticipants(numPart: number): void {
        this.numberOfParticipants = numPart;
    }

    /* ===== Getters ===== */

    public getEventID(): number {
        return this.eventID;
    }

    public getEventName(): string {
        return this.eventName;
    }

    public getEventDate(): string {
        return this.eventDate;
    }

    public getMaxParticipants(): number {
        return this.maxParticipants;
    }

    public getNumberOfParticipants(): number {
        return this.numberOfParticipants;
    }

    /* ===== Other Methods ===== */

    public hasAvailableSpots(): boolean {
        return this.numberOfParticipants < this.maxParticipants;
    }

    public addParticipant(): void {
        if (this.hasAvailableSpots()) {
            this.numberOfParticipants++;
        } else {
            console.log("No available spots for this event.");
        }
    }

    public displayEvent(): void {
        console.log("Event ID:", this.eventID);
        console.log("Event Name:", this.eventName);
        console.log("Event Date:", this.eventDate);
        console.log("Max Participants:", this.maxParticipants);
        console.log("Number of Participants:", this.numberOfParticipants);
    }
}