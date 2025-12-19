export default function FeatureCard({ title, description }) {
  return (
    <div className="border border-gray-200 bg-gray-50 p-6 text-center">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

