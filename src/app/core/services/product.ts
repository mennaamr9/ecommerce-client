import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { Observable } from 'rxjs';
import { IproductResponse, IproductsResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private _http: HttpClient) {}

  apiUrl = enviroment.apiURL + '/product';

  getAllProducts(): Observable<IproductsResponse> {
    return this._http.get<IproductsResponse>(this.apiUrl);
  }

  getProductBySlug(slug: string): Observable<IproductResponse> {
    return this._http.get<IproductResponse>(this.apiUrl + '/' + slug);
  }

  createProduct(data: FormData): Observable<IproductResponse> {
    return this._http.post<IproductResponse>(this.apiUrl, data);
  }

  deleteProduct(id: string): Observable<IproductResponse> {
    return this._http.delete<IproductResponse>(this.apiUrl + "/" + id);
  }
}
