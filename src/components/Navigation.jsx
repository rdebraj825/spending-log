import { NavLink } from "react-router";
import { signOutUser } from "../supabase/auth.service";
import { LogOut, HandCoins, BanknoteArrowUp, ChartPie } from "lucide-react";

export default function Navigation({ setErrorMsg }) {
  async function handleSignOut() {
    try {
      await signOutUser();
    } catch (error) {
      setErrorMsg(error || "Something went wrong");
    }
  }

  const linkClasses = ({ isActive }) =>
    `whitespace-nowrap rounded-none px-3 py-2 text-sm font-medium transition flex items-center gap-1
     ${
       isActive
         ? "bg-green-100 text-green-700"
         : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
     }`;

  return (
    <header
      className="
        bg-white shadow-sm
        p-3
        flex flex-col gap-3
        md:h-full md:flex-col md:p-4
      "
    >
      {/* Brand */}
      <NavLink to="/">
        <h1 className="text-lg md:text-xl font-bold text-green-600">
          Spending<span className="text-gray-900">Log</span>
        </h1>
      </NavLink>

      {/* Navigation (scrollable on mobile) */}
      <nav
        className="
          flex gap-2
          overflow-x-auto
          max-w-full
          md:flex-col md:gap-3 md:overflow-visible
        "
      >
        <NavLink to="/dashboard/add-expense" className={linkClasses}>
          <span>
            <BanknoteArrowUp stroke="currentColor" />
          </span>
          Add Expense
        </NavLink>

        <NavLink to="/dashboard/expenses-overview" className={linkClasses}>
          <span>
            <ChartPie stroke="currentColor" />
          </span>
          Expenses Overview
        </NavLink>
        <NavLink to="/dashboard/all-expenses" className={linkClasses}>
          <span>
            <HandCoins stroke="currentColor" />
          </span>
          All Expenses
        </NavLink>
      </nav>

      {/* Sign Out */}
      <button
        onClick={handleSignOut}
        className="
        flex items-center gap-1
          w-full md:w-auto
          mt-2 md:mt-6
          rounded-none border border-gray-300
          px-3 py-2 text-sm font-medium text-gray-600
          hover:bg-red-50 hover:text-red-600 transition
        "
      >
        <span>
          <LogOut stroke="currentColor" />
        </span>
        Sign Out
      </button>
    </header>
  );
}
