import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrls: ['./expense-form.scss']
})
export class ExpenseFormComponent implements OnInit {
  expenseForm!: FormGroup;
  expenseId?: number;

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.expenseForm = this.fb.group({
      title: ['', Validators.required],
      amount: [100, Validators.required],
      category: ['', Validators.required],
      date: ['', Validators.required],
    });

    this.expenseId = +this.route.snapshot.paramMap.get('id')!;
    if (this.expenseId) {
      this.expenseService.getExpenses().subscribe(data => {
        const exp = data.find(e => e.id === this.expenseId);
        if (exp) this.expenseForm.patchValue(exp);
      });
    }
  }

  onSubmit() {
    const expense: Expense = this.expenseForm.value;
    if (this.expenseId) {
      expense.id = this.expenseId;
      this.expenseService.updateExpense(expense).subscribe(() => this.router.navigate(['/']));
    } else {
      this.expenseService.addExpense(expense).subscribe(() => this.router.navigate(['/']));
    }
  }
}
