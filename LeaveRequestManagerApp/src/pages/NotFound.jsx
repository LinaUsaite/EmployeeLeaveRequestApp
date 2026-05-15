import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="rounded border bg-white p-8 text-center">
      <h1 className="text-3xl font-bold text-gray-900">404</h1>
      <p className="mt-2 text-gray-700">Page not found.</p>
      <Link
        to="/"
        className="mt-5 inline-block rounded bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
      >
        Go home
      </Link>
    </div>
  );
}
