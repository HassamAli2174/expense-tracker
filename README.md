# 💰 Expense Tracker (Angular + JSON Server)

A simple and efficient **Expense Tracker** built with **Angular** and **JSON Server**.  
This app allows users to **add**, **edit**, **view**, and **delete** expenses, along with category selection and date tracking.  
Perfect for learning **Angular CRUD operations**, **Reactive Forms**, and **API integration** with a mock backend.

---

## 🚀 Features

✅ Add, edit, and delete expenses  
✅ Category-based expense tracking  
✅ REST API integration using **JSON Server**  
✅ Reactive forms with validation  
✅ Fully responsive UI with clean styling  
✅ Reusable components and modular architecture  

---

## 🛠️ Tech Stack

- **Frontend:** Angular 18+
- **Backend:** JSON Server (mock API)
- **Language:** TypeScript
- **Styling:** CSS / SCSS
- **Tooling:** Angular CLI

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/ExpenseTracker.git
cd ExpenseTracker
```

Start the Mock Backend (JSON Server)
```
npx json-server --watch db.json --port 3000
```

Project Structure
src/
│
├── app/
│   ├── components/
│   │   ├── expense-list/
│   │   ├── expense-form/
│   │   └── ...
│   ├── services/
│   │   └── expense.service.ts
│   ├── models/
│   │   └── expense.model.ts
│   ├── app-routing.module.ts
│   ├── app.component.ts
│   └── app.module.ts
│
├── assets/
│   └── ...
│
├── environments/
│   └── environment.ts
│
└── db.json

```
ng version
npm install -g @angular/cli
ng new {project-name} --routing --style=scss
ng generate class models/expense --type=model
ng generate component components/expense-form
ng generate service services/expense
```

What You’ll Learn

Working with Reactive Forms and validations

Performing CRUD operations using Angular’s HttpClient

Managing API URLs from environment config

Using route parameters for edit mode

Handling asynchronous operations with Observables

Structuring scalable Angular projects
