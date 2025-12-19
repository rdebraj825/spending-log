import { createBrowserRouter, RouterProvider } from "react-router";
import AuthProvider from "./context/AuthContext";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ExpensesOverview from "./pages/ExpensesOverview";
import AddExpense from "./pages/AddExpense";
import AllExpenses from "./pages/AllExpenses";
import DashboardLayout from "./layout/DashboardLayout";
import AuthLayout from "./layout/AuthLayout";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "auth",
      element: <AuthLayout />,
      children: [
        {
          path: "sign-up",
          element: <SignUp />,
        },
        {
          path: "sign-in",
          element: <SignIn />,
        },
      ],
    },
    {
      path: "dashboard",
      element: <DashboardLayout />,
      children: [
        {
          index: true,
          element: <ExpensesOverview />,
        },
        {
          path: "expenses-overview",
          element: <ExpensesOverview />,
        },
        {
          path: "add-expense",
          element: <AddExpense />,
        },
        {
          path: "all-expenses",
          element: <AllExpenses />,
        },
      ],
    },
  ]);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
