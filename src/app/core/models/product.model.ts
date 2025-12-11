export interface Iproduct{
  _id:string;
  name:string;
  price:number;
  slug:string;
  desc:string;
  stock:number;
  Image:string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  subCategory: {
    _id: string;
    name: string;
    slug: string;
  };
}

export interface IproductsResponse{
  message:string;
  data:Iproduct[];
}

export interface IproductResponse{
  message:string;
  data:Iproduct;
}



