export interface IEmployeeListPayload {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  joiningDate: string;
  status: boolean;
}

export interface IDeleteEmployeePayload {
  id: string;
}

export interface IEmployeeAddEditPayload {
  name: string;
  email: string;
  phone: string;
  role: string;
  joiningDate: string;
  status: boolean;
}

export interface IEmployeeUpdatePayload {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  joiningDate: string;
  status: boolean;
}
