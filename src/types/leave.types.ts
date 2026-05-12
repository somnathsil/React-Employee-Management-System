export interface ILeaveListPayload {
  id: string;
  employee_name: string;
  leave_type: string;
  date?: string;
  start_date?: string;
  end_date?: string;
  reason: string;
  status: string; // 0 - Rejected, 1 - Approved, 2 - Pending
}

export interface IDeleteLeavePayload {
  id: string;
}

export interface ILeaveAddPayload {
  employee_name: string;
  leave_type: string;
  date?: string;
  start_date?: string;
  end_date?: string;
  reason: string;
  status: string; // 0 - Rejected, 1 - Approved, 2 - Pending
}

export interface ILeaveUpdatePayload {
  id: string;
  employee_name: string;
  leave_type: string;
  date?: string;
  start_date?: string;
  end_date?: string;
  reason: string;
  status: string; // 0 - Rejected, 1 - Approved, 2 - Pending
}
