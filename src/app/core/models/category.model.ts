export interface ICategory{
  _id: string;
  name:string;
  slug:string;
}

export interface IcategoryResponse{
  message:string;
  data:ICategory;
}

export interface IcategoriesResponse{
  message:string;
  data:ICategory[];
}


export interface ISubCategory{
   _id: string;
  name: string;
  slug: string;
  category: {
    _id: string;
    name: string;
  };
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}


export interface IsubcategoryResponse{
  message:string;
  data:ISubCategory;
}

export interface IsubcategoriesResponse{
  message:string;
  data:ISubCategory[];
}



