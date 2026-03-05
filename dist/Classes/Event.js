"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Event = void 0;
class Event {
    // Constructor
    constructor(id, name, date, maxPart) {
        this.eventID = id;
        this.eventName = name;
        this.eventDate = date;
        this.maxParticipants = maxPart;
        this.numberOfParticipants = 0; // initially set to 0
    }
    /* ===== Setters ===== */
    setEventID(id) {
        this.eventID = id;
    }
    setEventName(name) {
        this.eventName = name;
    }
    setEventDate(date) {
        this.eventDate = date;
    }
    setMaxParticipants(maxPart) {
        this.maxParticipants = maxPart;
    }
    setNumberOfParticipants(numPart) {
        this.numberOfParticipants = numPart;
    }
    /* ===== Getters ===== */
    getEventID() {
        return this.eventID;
    }
    getEventName() {
        return this.eventName;
    }
    getEventDate() {
        return this.eventDate;
    }
    getMaxParticipants() {
        return this.maxParticipants;
    }
    getNumberOfParticipants() {
        return this.numberOfParticipants;
    }
    /* ===== Other Methods ===== */
    hasAvailableSpots() {
        return this.numberOfParticipants < this.maxParticipants;
    }
    addParticipant() {
        if (this.hasAvailableSpots()) {
            this.numberOfParticipants++;
        }
        else {
            console.log("No available spots for this event.");
        }
    }
    displayEvent() {
        console.log("Event ID:", this.eventID);
        console.log("Event Name:", this.eventName);
        console.log("Event Date:", this.eventDate);
        console.log("Max Participants:", this.maxParticipants);
        console.log("Number of Participants:", this.numberOfParticipants);
    }
}
exports.Event = Event;
