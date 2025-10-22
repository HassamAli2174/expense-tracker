import { Routes } from '@angular/router';
import { ExpenseListComponent } from './components/expense-list/expense-list';
import { ExpenseFormComponent } from './components/expense-form/expense-form';

export const routes: Routes = [
    { path: '', component: ExpenseListComponent },
    { path: 'add', component: ExpenseFormComponent },
    { path: 'edit/:id', component: ExpenseFormComponent },
];
