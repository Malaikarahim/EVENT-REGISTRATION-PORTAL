import { Injectable } from '@angular/core';
import { Participant } from '../models/participant';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private storageKey = 'participants';

  getParticipants(): Participant[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  addParticipant(participant: Participant): void {
    const participants = this.getParticipants();
    participant.id = new Date().getTime();
    participants.push(participant);
    localStorage.setItem(this.storageKey, JSON.stringify(participants));
  }

  deleteParticipant(id: number): void {
    const participants = this.getParticipants().filter(
      p => p.id !== id
    );

    localStorage.setItem(this.storageKey, JSON.stringify(participants));
  }

}