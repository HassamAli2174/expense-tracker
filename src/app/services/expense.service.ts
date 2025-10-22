import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Expense } from '../models/expense.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private apiUrl = `${environment.apiUrl}/expenses`;

  constructor(private http: HttpClient) { }

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl);
  }

  // addExpense(expense: Expense): Observable<Expense> {
  //   return this.http.post<Expense>(this.apiUrl, expense);
  // }
  addExpense(expense: Expense): Observable<Expense> {
    // 🚀 Let json-server handle the ID
    const { id, ...expenseData } = expense;
    return this.http.post<Expense>(this.apiUrl, expenseData);
  }
  getExpenseById(id:number): Observable<Expense>{
    return this.http.get<Expense>(`${this.apiUrl}/${id}`);
  }
  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(`${this.apiUrl}/${expense.id}`, expense);
  }


  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTotalAmount(): Observable<number> {
    return this.getExpenses().pipe(
      map(expenses => expenses.reduce((acc, exp) => acc + exp.amount, 0))
    );
  }
}
