import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.scss']
})
export class ExpenseListComponent {
  expenses = [
    { id: 1, title: 'Groceries', amount: 5000, category: 'Food', date: '2025-10-01' },
    { id: 2, title: 'Transport', amount: 2000, category: 'Travel', date: '2025-10-05' },
  ];

  get totalAmount() {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  deleteExpense(id: number) {
    this.expenses = this.expenses.filter(exp => exp.id !== id);
  }
}
