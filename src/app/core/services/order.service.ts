import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IOrderResponse, IOrdersResponse } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  
  apiUrl = enviroment.apiURL + '/order';

  constructor(private _http:HttpClient){}

  createOrder(orderData: any): Observable<IOrderResponse> {
  return this._http.post<IOrderResponse>(this.apiUrl, orderData);
}

getAllOrders():Observable<IOrdersResponse>{
  return this._http.get<IOrdersResponse>(this.apiUrl);
}

}
