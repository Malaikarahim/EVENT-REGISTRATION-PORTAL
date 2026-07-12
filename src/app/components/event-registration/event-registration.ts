import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Participant } from '../../models/participant';
import { EventService } from '../../services/event';

@Component({
  selector: 'app-event-registration',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './event-registration.html',
  styleUrl: './event-registration.css'
})
export class EventRegistration {

  registrationForm: FormGroup;
  participants: Participant[] = [];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router
  ) {

    this.registrationForm = this.fb.group({

      participantName: ['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      eventName: ['', Validators.required],

      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ]

    });

    this.loadParticipants();

  }

  loadParticipants(): void {

    this.participants = this.eventService.getParticipants();

  }

  addParticipant(): void {

    if (this.registrationForm.valid) {

      this.eventService.addParticipant(this.registrationForm.value);

      this.loadParticipants();

      this.registrationForm.reset();

      this.registrationForm.markAsPristine();

      this.registrationForm.markAsUntouched();

      alert('Participant Registered Successfully');

    } else {

      this.registrationForm.markAllAsTouched();

    }

  }

  deleteParticipant(id: number): void {

    this.eventService.deleteParticipant(id);

    this.loadParticipants();

  }

  goDashboard(): void {

    this.router.navigate(['/dashboard']);

  }

  logout(): void {

    if (confirm('Are you sure you want to logout?')) {

      this.router.navigate(['/login']);

    }

  }

}