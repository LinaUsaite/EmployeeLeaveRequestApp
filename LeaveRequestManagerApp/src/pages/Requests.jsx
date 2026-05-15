import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteRequest, getRequests } from '../api.js';

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({
    employeeName: '',
    department: '',
    leaveType: 'All',
    status: 'All',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestToDelete, setRequestToDelete] = useState(null);

  useEffect(() => {
    getRequests()
      .then(setRequests)
      .catch(() => setError('Could not load requests. Make sure the JSON server is running.'))
      .finally(() => setLoading(false));
  }, []);

  const visibleRequests = useMemo(() => {
    return [...requests]
      .filter((request) =>
        request.employeeName.toLowerCase().includes(filters.employeeName.toLowerCase().trim())
      )
      .filter((request) =>
        request.department.toLowerCase().includes(filters.department.toLowerCase().trim())
      )
      .filter((request) => filters.leaveType === 'All' || request.leaveType === filters.leaveType)
      .filter((request) => filters.status === 'All' || request.status === filters.status)
      .sort((a, b) => a.employeeName.localeCompare(b.employeeName));
  }, [filters, requests]);

  function handleFilterChange(event) {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  }

  async function handleDelete() {
    await deleteRequest(requestToDelete.id);
    setRequests((current) => current.filter((request) => request.id !== requestToDelete.id));
    setRequestToDelete(null);
  }

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Requests list</h1>
        <Link
          to="/requests/new"
          className="rounded bg-emerald-700 px-4 py-2 text-center font-medium text-white hover:bg-emerald-800"
        >
          New request
        </Link>
      </div>

      <div className="mb-6 grid gap-3 rounded border bg-white p-4 md:grid-cols-4">
        <input
          name="employeeName"
          value={filters.employeeName}
          onChange={handleFilterChange}
          placeholder="Employee name"
          className="rounded border px-3 py-2"
        />
        <input
          name="department"
          value={filters.department}
          onChange={handleFilterChange}
          placeholder="Department"
          className="rounded border px-3 py-2"
        />
        <select
          name="leaveType"
          value={filters.leaveType}
          onChange={handleFilterChange}
          className="rounded border bg-white px-3 py-2"
        >
          <option value="All">All leave types</option>
          <option value="Vacation">Vacation</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Remote Work">Remote Work</option>
          <option value="Unpaid Leave">Unpaid Leave</option>
        </select>
        <select
          name="status"
          value={filters.status}
          onChange={handleFilterChange}
          className="rounded border bg-white px-3 py-2"
        >
          <option value="All">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      ) : visibleRequests.length === 0 ? (
        <p className="rounded border bg-white px-4 py-3 text-gray-700">
          No requests found.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRequests.map((request) => (
            <article key={request.id} className="rounded border bg-white p-4">
              <p className="text-lg font-bold">
                {request.employeeName} {request.department}
              </p>
              <p className="text-sm text-gray-600">Leave type {request.leaveType}</p>
              <p className="text-sm text-gray-600">
                Dates {request.startDate} - {request.endDate}
              </p>
              <p className="text-sm text-gray-600">Status {request.status}</p>
              <p className="mt-2 text-sm">Reason {request.reason}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={`/requests/${request.id}`}
                  className="rounded border border-emerald-700 px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-50"
                >
                  View
                </Link>
                <Link
                  to={`/requests/${request.id}/edit`}
                  className="rounded border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setRequestToDelete(request)}
                  className="rounded bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {requestToDelete && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded bg-white p-5 shadow-lg">
            <h2 className="text-lg font-bold">Delete request?</h2>
            <p className="mt-2 text-sm text-gray-700">
              This will remove {requestToDelete.employeeName}'s leave request.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRequestToDelete(null)}
                className="rounded border px-3 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="rounded bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
