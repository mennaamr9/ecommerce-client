import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { Observable } from 'rxjs';
import { IcategoriesResponse, IcategoryResponse, IsubcategoriesResponse, IsubcategoryResponse } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class Category {
   constructor(private _http: HttpClient) {}

  apiUrl = enviroment.apiURL ;

  getAllcategories(): Observable<IcategoriesResponse> {
    return this._http.get<IcategoriesResponse>(this.apiUrl + '/category');
  };

  createCategory(data: FormData): Observable<IcategoryResponse> {
   return this._http.post<IcategoryResponse>(this.apiUrl + '/category', data);
  }

  // subcategory endpoints 

   getAllSubCategories(): Observable<IsubcategoriesResponse> {
    return this._http.get<IsubcategoriesResponse>(this.apiUrl + '/subcategory');
  }

  createSubCategory(data: FormData): Observable<IsubcategoryResponse> {
   return this._http.post<IsubcategoryResponse>(this.apiUrl + '/subcategory', data);
  }

  // getProductBySlug(slug: string): Observable<IproductResponse> {
  //   return this._http.get<IproductResponse>(this.apiUrl + '/' + slug);
  // }


   
  
}
