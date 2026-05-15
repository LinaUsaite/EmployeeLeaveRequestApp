const emptyForm = {
  employeeName: '',
  department: '',
  leaveType: '',
  startDate: '',
  endDate: '',
  status: 'Pending',
  reason: '',
};

export default function RequestForm({
  form = emptyForm,
  setForm,
  errors = {},
  onSubmit,
  submitText,
}) {
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded border bg-white p-5">
      <Field label="Full name" error={errors.employeeName}>
        <input
          name="employeeName"
          value={form.employeeName}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
      </Field>

      <Field label="Department" error={errors.department}>
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
      </Field>

      <Field label="LeaveType" error={errors.leaveType}>
        <select
          name="leaveType"
          value={form.leaveType}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        >
          <option value="">Select leave type</option>
          <option value="Vacation">Vacation</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Remote Work">Remote Work</option>
          <option value="Unpaid Leave">Unpaid Leave</option>
        </select>
      </Field>

      <Field label="Start date" error={errors.startDate}>
        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
      </Field>

      <Field label="End date" error={errors.endDate}>
        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
      </Field>

      <Field label="Status" error={errors.status}>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        >
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </Field>

      <Field label="Reason" error={errors.reason}>
        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          className="min-h-28 w-full rounded border px-3 py-2"
        />
      </Field>

      <button className="rounded bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800">
        {submitText}
      </button>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
