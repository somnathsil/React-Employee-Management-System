export interface IDepartmentListPayload {
  id: string;
  department_name: string;
  status: boolean;
}

export interface IDeleteDepartmentPayload {
  id: string;
}

export interface IDepartmentAddPayload {
  department_name: string;
  status: boolean;
}

export interface IDepartmentUpdatePayload {
  id: string;
  department_name: string;
  status: boolean;
}
