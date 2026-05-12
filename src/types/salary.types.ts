export interface ISalaryListPayload {
  id: string;
  employee_name: string;
  employee_id: string;
  role: string;
  pf: "Yes" | "No"; // better than plain string
  salary: string; // numeric but stored as string
  status: boolean;
}

export interface IDeleteSalaryPayload {
  id: string;
}

export interface ISalaryAddPayload {
  employee_name: string;
  employee_id: string;
  role: string;
  pf: string; // better than plain string
  salary: string; // numeric but stored as string
  status: boolean;
}

export interface ISalaryUpdatePayload {
  id: string;
  employee_name: string;
  employee_id: string;
  role: string;
  pf: string; // better than plain string
  salary: string; // numeric but stored as string
  status: boolean;
}
