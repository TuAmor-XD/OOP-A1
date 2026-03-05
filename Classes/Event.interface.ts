export interface IEvent {
    // Getters
    getEventID(): number;
    getEventName(): string;
    getEventDate(): string;
    getMaxParticipants(): number;
    getNumberOfParticipants(): number;

    // Setters
    setEventID(id: number): void;
    setEventName(name: string): void;
    setEventDate(date: string): void;
    setMaxParticipants(maxPart: number): void;
    setNumberOfParticipants(numPart: number): void;

    // Other methods
    hasAvailableSpots(): boolean;
    addParticipant(): void;
    displayEvent(): void;
}