export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  addresses: IAddress[];
}

export interface IAddress {
  _id: string;
  city: string;
  street: string;
  phone: string;
  isDefault: boolean;
  isDeleted: boolean;
}



export interface IUsersResponse {
  status: string;
  user: IUser[];
}

export interface IUserResponse {
  status: string;
  user: IUser;
}



