export function validateRequest(form) {
  const errors = {};

  if (!form.employeeName.trim()) errors.employeeName = 'Enter employee name';
  if (!form.department.trim()) errors.department = 'Enter department';
  if (!['Vacation', 'Sick Leave', 'Remote Work', 'Unpaid Leave'].includes(form.leaveType)) {
    errors.leaveType = 'Select leave type';
  }
  if (!form.startDate) errors.startDate = 'Select start date';
  if (!form.endDate) errors.endDate = 'Select end date';
  if (form.startDate && form.endDate && form.endDate < form.startDate) {
    errors.endDate = 'End date must be after or equal to start date';
  }
  if (!['Pending', 'Approved', 'Rejected'].includes(form.status)) {
    errors.status = 'Select status';
  }
  if (!form.reason.trim()) errors.reason = 'Enter reason';
  if (form.reason.trim() && form.reason.trim().length < 10) {
    errors.reason = 'Reason must be at least 10 characters';
  }

  return errors;
}

export function prepareRequest(form) {
  return {
    employeeName: form.employeeName.trim(),
    department: form.department.trim(),
    leaveType: form.leaveType,
    startDate: form.startDate,
    endDate: form.endDate,
    status: form.status,
    reason: form.reason.trim(),
    createdAt: form.createdAt || new Date().toISOString().slice(0, 10),
  };
}
