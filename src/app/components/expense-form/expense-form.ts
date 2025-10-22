import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  templateUrl: './expense-form.html',
  styleUrls: ['./expense-form.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class ExpenseFormComponent implements OnInit {
  expenseForm!: FormGroup;
  expenseId?: number;
  isEditMode = false;
  loading = false;
  categories: string[] = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Other'];

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
    public router: Router
  ) { }

  ngOnInit(): void {
    this.expenseForm = this.fb.group({
      id: [null],
      title: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]],
      category: ['', Validators.required],
      date: ['', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.expenseId = Number(id);
      this.loadExpenseData(this.expenseId); // ✅ properly loads from backend
    }
  }

  /** ✅ Fetch expense data from API */
  loadExpenseData(id: number): void {
    this.loading = true;
    this.expenseService.getExpenseById(id).subscribe({
      next: (expense) => {
        if (expense) {
          // Patch values correctly including ID
          this.expenseForm.patchValue({
            id: expense.id,
            title: expense.title,
            amount: expense.amount,
            category: expense.category,
            date: expense.date
          });
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading expense', err);
        this.loading = false;
      }
    });
  }

  /** ✅ Handle form submission for Add + Edit */
  onSubmit(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    const expenseData: Expense = this.expenseForm.value;
    this.loading = true;

    if (this.isEditMode && expenseData.id) {
      // ✅ Update existing expense
      this.expenseService.updateExpense(expenseData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.loading = false;
          console.error('Error updating expense', err);
        }
      });
    } else {
      // ✅ Add new expense
      this.expenseService.addExpense(expenseData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.loading = false;
          console.error('Error adding expense', err);
        }
      });
    }
  }
}
