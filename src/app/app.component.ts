import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container mt-4">
      <h1 class="text-center mb-4">💰 Expense Tracker</h1>
      <nav class="mb-3">
        <a routerLink="/" class="btn btn-primary me-2">Home</a>
        <a routerLink="/add" class="btn btn-success">Add Expense</a>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  imports: [RouterModule]
})
export class AppComponent { }
