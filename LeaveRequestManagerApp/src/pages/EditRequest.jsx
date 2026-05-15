import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRequest, updateRequest } from '../api.js';
import RequestForm from '../components/RequestForm.jsx';
import { prepareRequest, validateRequest } from '../utils/validation.js';

export default function EditRequest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    getRequest(id)
      .then((request) =>
        setForm({
          employeeName: request.employeeName,
          department: request.department,
          leaveType: request.leaveType,
          startDate: request.startDate,
          endDate: request.endDate,
          status: request.status,
          reason: request.reason,
          createdAt: request.createdAt,
        })
      )
      .catch(() => setLoadError('Request was not found.'));
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRequest(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await updateRequest(id, prepareRequest(form));
    navigate(`/requests/${id}`);
  }

  if (loadError) {
    return <p className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">{loadError}</p>;
  }

  if (!form) return <p>Loading...</p>;

  return (
    <div className="max-w-xl">
      <Link to={`/requests/${id}`} className="text-sm font-medium text-emerald-800 hover:underline">
        Return to details
      </Link>
      <h1 className="mb-5 mt-3 text-2xl font-bold">Edit leave request</h1>
      <RequestForm
        form={form}
        setForm={setForm}
        errors={errors}
        onSubmit={handleSubmit}
        submitText="Save changes"
      />
    </div>
  );
}
