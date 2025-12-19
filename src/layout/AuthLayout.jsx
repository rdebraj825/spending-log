import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 ">
      <div className="w-full max-w-md shadow-sm p-6">
        {/* Brand */}
        <h1 className="mb-6 text-center text-2xl font-bold">
          <span className="text-green-600">Spending</span>
          <span className="text-gray-900">Log</span>
        </h1>

        {/* Child routes will be centered inside this card */}
        <Outlet />
      </div>
    </div>
  );
}
