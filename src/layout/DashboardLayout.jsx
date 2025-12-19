import { Navigate, Outlet } from "react-router";
import Navigation from "../components/Navigation";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
export default function DashboardLayout() {
  const [errorMsg, setErrorMsg] = useState("");
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to={"/auth/sign-in"} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="
          max-w-5xl mx-auto w-full
          flex flex-col md:flex-row
          gap-4 p-4
        "
      >
        {/* Navigation */}
        <aside className="md:w-56">
          <Navigation setErrorMsg={setErrorMsg} />
        </aside>

        {/* Main Content */}
        <main
          className="
            flex-1 bg-white shadow-sm
            p-4 md:p-6
            overflow-y-auto
          "
        >
          {/* Error Message */}
          {errorMsg && (
            <div className="mb-4 rounded bg-red-50 px-4 py-2 text-sm text-red-600">
              {errorMsg}
            </div>
          )}

          <Outlet />
        </main>
      </div>
    </div>
  );
}
