import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, CurrencyPipe, NgForOf } from '@angular/common';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, NgForOf], 
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.scss']
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];
  totalAmount: number = 0;

  constructor(private expenseService: ExpenseService, private router: Router) { }

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses(): void {
    this.expenseService.getExpenses().subscribe({
      next: (data) => {
        console.log('Fetched expenses:', data);
        this.expenses = data;
        this.calculateTotal(); // ✅ update total immediately
      },
      error: (err) => console.error('Error loading expenses', err)
    });
  }

  calculateTotal(): void {
    this.totalAmount = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }

  deleteExpense(id: number): void {
    this.expenseService.deleteExpense(id).subscribe({
      next: () => {
        this.expenses = this.expenses.filter(exp => exp.id !== id);
        this.calculateTotal();
      },
      error: (err) => console.error('Error deleting expense', err)
    });
  }

  // editExpense(id: number): void {
  //   if (id != null) {
  //     this.router.navigate(['/edit', id]);
  //   } else {
  //     console.error('Expense ID is null or undefined');
  //   }
  // }
  editExpense(expense: Expense): void {
    if (expense.id != null && !isNaN(+expense.id)) {
      this.router.navigate(['/edit', expense.id]);
    } else {
      console.error('Expense ID is invalid:', expense);
    }
  }

  addExpense(): void {
    this.router.navigate(['/add']);
  }
}
