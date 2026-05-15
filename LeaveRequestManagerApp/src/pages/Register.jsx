import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRequest } from '../api.js';
import RequestForm from '../components/RequestForm.jsx';
import { prepareRequest, validateRequest } from '../utils/validation.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    employeeName: '',
    department: '',
    leaveType: '',
    startDate: '',
    endDate: '',
    status: 'Pending',
    reason: '',
  });
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRequest(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await createRequest(prepareRequest(form));
    navigate('/requests');
  }

  return (
    <div className="max-w-xl">
      <h1 className="mb-5 text-2xl font-bold">New leave request</h1>
      <RequestForm
        form={form}
        setForm={setForm}
        errors={errors}
        onSubmit={handleSubmit}
        submitText="Create request"
      />
    </div>
  );
}
