import { Component, inject, OnInit, signal } from '@angular/core';
import { Health } from '../services/health';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  protected readonly title = signal('Home.Dev');
  private healthService = inject(Health);
  protected healthStatus = signal<string | null>(null);

  ngOnInit(): void {
    this.healthService.getHealth().subscribe({
      next: (status) => {
        this.healthStatus.set(status.status);
      },
      error: (error) => {
        console.error('Error fetching health status:', error);
      }
    })
  }
}
