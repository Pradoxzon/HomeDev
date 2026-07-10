import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Health } from './services/health';
import { NavBar } from './nav-bar/nav-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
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
