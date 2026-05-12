export interface IRoleListPayload {
  id: string;
  role_name: string;
  status: boolean;
}

export interface IDeleteRolePayload {
  id: string;
}

export interface IRoleAddPayload {
  role_name: string;
  status: boolean;
}

export interface IRoleUpdatePayload {
  id: string;
  role_name: string;
  status: boolean;
}
