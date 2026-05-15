import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRequests } from '../api.js';
import logo from '../assets/logo.svg';

export default function Home() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getRequests()
      .then(setRequests)
      .catch(() => setError('Could not load request statistics.'))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: requests.length,
    Pending: requests.filter((request) => request.status === 'Pending').length,
    Approved: requests.filter((request) => request.status === 'Approved').length,
    Rejected: requests.filter((request) => request.status === 'Rejected').length,
  };

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-5 rounded border bg-white p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <img src={logo} alt="Leave request management logo" className="mb-4 h-14 w-14" />
          <h1 className="text-3xl font-bold text-gray-900">Leave Request Management</h1>
          <p className="mt-3 text-gray-700">
            Internal HR tool for creating, reviewing, updating, and tracking employee leave
            requests.
          </p>
          <Link
            to="/requests/new"
            className="mt-5 inline-block rounded bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
          >
            Create request
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Requests statistic</h2>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-4">
            <Stat label="Total" value={stats.total} />
            <Stat label="Pending" value={stats.Pending} />
            <Stat label="Approved" value={stats.Approved} />
            <Stat label="Rejected" value={stats.Rejected} />
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded border bg-white p-4">
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-bold text-emerald-800">{value}</p>
    </div>
  );
}
