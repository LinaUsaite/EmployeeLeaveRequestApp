import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRequest } from '../api.js';

export default function RequestDetails() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getRequest(id)
      .then(setRequest)
      .catch(() => setError('Request was not found.'));
  }, [id]);

  if (error) return <p className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">{error}</p>;
  if (!request) return <p>Loading...</p>;

  return (
    <div className="max-w-xl">
      <Link to="/requests" className="text-sm font-medium text-emerald-800 hover:underline">
        Return to list
      </Link>
      <h1 className="mb-5 mt-3 text-2xl font-bold">{request.employeeName}</h1>

      <dl className="space-y-3 rounded border bg-white p-5">
        <Row label="Department" value={request.department} />
        <Row label="Leave type" value={request.leaveType} />
        <Row label="Start date" value={request.startDate} />
        <Row label="End date" value={request.endDate} />
        <Row label="Status" value={request.status} />
        <Row label="Created at" value={request.createdAt} />
        <Row label="Reason" value={request.reason} />
      </dl>

      <Link
        to={`/requests/${request.id}/edit`}
        className="mt-4 inline-block rounded bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
      >
        Edit request
      </Link>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <dt className="text-sm font-medium text-gray-600">{label}</dt>
      <dd className="text-gray-900">{value}</dd>
    </div>
  );
}
