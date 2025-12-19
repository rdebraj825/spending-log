import { Link } from "react-router";
import FeatureCard from "../components/FeatureCard";
import { MoveRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Brand */}
      <header className="max-w-6xl mx-auto px-6 py-6">
        <h1 className="text-2xl font-bold text-green-600">
          Spending<span className="text-gray-900">Log</span>
        </h1>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Take Control of Your <span className="text-green-600">Expenses</span>
        </h2>

        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          SpendingLog helps you track daily expenses, understand your spending
          habits, and make smarter financial decisions — all in one place.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-1 bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition"
          >
            Go to Dashboard <MoveRight stroke="currentColor" />
          </Link>

          <Link
            to="/auth/sign-in"
            className="border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Why use <span className="text-green-600">SpendingLog</span>?
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <FeatureCard
              title="Track Expenses"
              description="Easily log your daily expenses and keep everything organized."
            />
            <FeatureCard
              title="Clear Insights"
              description="View all your expenses in one place and understand your spending patterns."
            />
            <FeatureCard
              title="Secure & Private"
              description="Your financial data is protected with secure authentication."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20  text-center bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-900">
          Start managing your money today
        </h2>

        <p className="mt-3 text-gray-600">
          Create an account and build better spending habits.
        </p>

        <Link
          to="/auth/sign-up"
          className="inline-block mt-6 bg-green-600 px-8 py-3 text-white font-medium hover:bg-green-700 transition"
        >
          Get Started for Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} SpendingLog. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
