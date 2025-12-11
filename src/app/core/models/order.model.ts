export interface IOrderItem {
  product: string; // productId
  quantity: number;
  price: number;
  _id?: string;
}

export interface IAddress {
  city?: string;
  street?: string;
  phone: string | number;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
}

export interface IOrder {
  _id: string;
  user: IUser;
  productItems: IOrderItem[];
  totalPrice: number;
  address: string | IAddress;
  status: string; // "pending", "processing", "delivered", etc.
  phone: string | number;
  orderDate?: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}


export interface IOrderResponse {
  status: string;
  message: string;
  data: IOrder;
}

export interface IOrdersResponse {
  status: string;
  message: string;
  data: IOrder[];
}
