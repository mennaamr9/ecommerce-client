import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { Observable } from 'rxjs';
import { ICartResponse } from '../models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  constructor(private _http: HttpClient){}

  apiUrl = enviroment.apiURL + '/cart';

  getUserCart():Observable<ICartResponse>{
    return this._http.get<ICartResponse>(this.apiUrl)
  };

  addItemToCart(productId: string , quantity: number):Observable<ICartResponse>{
    return this._http.post<ICartResponse>(this.apiUrl ,{
      productId,
      quantity
    })
  };

  removeItemFromCart(id:string):Observable<ICartResponse>{
    return this._http.delete<ICartResponse>(`${this.apiUrl}/${id}`);
  }

  clearUserCart(): Observable<ICartResponse> {
  return this._http.delete<ICartResponse>(`${this.apiUrl}/clear`);
}


//   updateQuantityCart(id: string, body: any): Observable<ICartResponse> {
//   return this._http.put<ICartResponse>(`${this.apiUrl}/${id}`, body);
// }


}
