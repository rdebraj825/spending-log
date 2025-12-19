# SpendingLog

A modern Expense Tracker web application built with React that allows users to securely manage, track, and analyze their expenses through a clean dashboard interface. The application includes authentication, protected routes, and modular layouts for scalability.

## Features

### User Authentication

- Sign Up & Sign In flow

- Auth context for global user state

### Dashboard Overview

- Expense summary and overview page

### Add Expenses

- Add new expenses with relevant details

### All Expenses View

- View and manage all recorded expenses

### Download Expenses

- Download CSV file of all expenses

## Tech Stack

### Frontend

- React.js

### Backend

- Supabase

## Application Routes

### Public Routes

| Path            | Description       |
| --------------- | ----------------- |
| `/`             | Home page         |
| `/auth/sign-up` | User registration |
| `/auth/sign-in` | User login        |

### Protected Dashboard Routes

| Path                           | Description                 |
| ------------------------------ | --------------------------- |
| `/dashboard`                   | Expenses overview (default) |
| `/dashboard/expenses-overview` | Expense summary             |
| `/dashboard/add-expense`       | Add new expense             |
| `/dashboard/all-expenses`      | View all expenses           |

