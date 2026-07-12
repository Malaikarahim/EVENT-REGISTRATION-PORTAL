import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private router: Router) {}

  registerParticipant() {
    this.router.navigate(['/event-registration']);
  }

  logout() {

    if(confirm('Are you sure you want to logout?')){

      this.router.navigate(['/login']);

    }

  }

}