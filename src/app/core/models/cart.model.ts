export interface ICartItem {
  _id: string;
  productId: {
    _id: string;
    name: string;
    price: number;
    Image: string;
    stock: number;
    slug: string;
  };
  quantity: number;
  price: number;
}

export interface ICartResponse {
  cart: IUserCart;
}

export interface IUserCart {
  _id: string;
  userId: string;
  cartItem: ICartItem[];
  totalPrice: number;
}

