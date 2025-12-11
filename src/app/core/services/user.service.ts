import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { Observable } from 'rxjs';
import { IUserResponse, IUsersResponse } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  constructor(private _http:HttpClient) {}

  apiUrl = enviroment.apiURL + '/user';

  getAllUsers():Observable<IUsersResponse>{
    return this._http.get<IUsersResponse>(this.apiUrl);
  }

  getProfile():Observable<IUserResponse>{
    return this._http.get<IUserResponse>(this.apiUrl);
  }
  
}
