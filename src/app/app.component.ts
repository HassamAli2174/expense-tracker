import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/">💰 Expense Tracker</a>

        <div>
            <a routerLink="/" class="nav-link text-light d-inline-block me-3">
                <i class="bi bi-list-ul"></i> List
            </a>
            <a routerLink="/add" class="nav-link text-light d-inline-block">
                <i class="bi bi-plus-circle"></i> Add Expense
            </a>
        </div>
    </div>
</nav>

<div class="container mt-4">
    <router-outlet></router-outlet>
</div>
  `,
  imports: [RouterModule]
})
export class AppComponent { }
