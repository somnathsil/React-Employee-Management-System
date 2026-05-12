export interface IUserListPayload {
  id: string;
  username: string;
  email: string;
  status: boolean;
}

export interface IDeleteUserPayload {
  id: string;
}

export interface IUserAddPayload {
  username: string;
  email: string;
  status: boolean;
}

export interface IUserUpdatePayload {
  id: string;
  username: string;
  email: string;
  status: boolean;
}
